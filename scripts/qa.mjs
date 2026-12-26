import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const baseUrl = process.env.QA_URL ?? "http://127.0.0.1:4173";
const artifactsDir = "/opt/cursor/artifacts";

const viewports = [
  { name: "desktop", width: 1280, height: 800 },
  { name: "mobile", width: 390, height: 844 },
];

async function runViewport(browser, viewport) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
  });
  const page = await context.newPage();
  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];

  page.on("console", (message) => {
    if (message.type() === "error") {
      consoleErrors.push(message.text());
    }
  });
  page.on("pageerror", (error) => {
    pageErrors.push(error.message);
  });
  page.on("requestfailed", (request) => {
    failedRequests.push(`${request.failure()?.errorText ?? "failed"} ${request.url()}`);
  });
  page.on("response", (response) => {
    if (response.status() >= 400) {
      failedRequests.push(`${response.status()} ${response.url()}`);
    }
  });

  await page.goto(baseUrl, { waitUntil: "networkidle" });

  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  if (overflow.scrollWidth > overflow.innerWidth) {
    throw new Error(
      `${viewport.name}: horizontal overflow ${overflow.scrollWidth} > ${overflow.innerWidth}`,
    );
  }

  await page.getByRole("heading", { level: 1 }).waitFor();
  await page.getByRole("link", { name: "Call (253) 302-1840" }).first().waitFor();

  if (viewport.name === "mobile") {
    await page.getByRole("link", { name: "Request estimate" }).waitFor();
  }

  await page.locator("#estimate").scrollIntoViewIfNeeded();
  await page.getByLabel("Name").fill("Jordan Hale");
  await page.getByLabel("Phone").fill("(253) 302-1840");
  await page.getByLabel("Email").fill("jordan@example.com");
  await page.getByLabel("What do you need help with?").fill(
    "Kitchen sink is leaking under the cabinet.",
  );
  await page.getByRole("button", { name: "Preview Request" }).click();
  await page.getByRole("status").waitFor();
  await page.getByText("Preview request recorded").waitFor();
  await page.getByText("Nothing was sent to Tony's Plumbing LLC").waitFor();

  await page.screenshot({
    path: `${artifactsDir}/tonys_plumbing_${viewport.name}.png`,
    fullPage: true,
  });

  if (consoleErrors.length || pageErrors.length || failedRequests.length) {
    throw new Error(
      JSON.stringify(
        { viewport: viewport.name, consoleErrors, pageErrors, failedRequests },
        null,
        2,
      ),
    );
  }

  await context.close();
  return {
    viewport: viewport.name,
    overflow,
    consoleErrors: consoleErrors.length,
    pageErrors: pageErrors.length,
    failedRequests: failedRequests.length,
  };
}

await mkdir(artifactsDir, { recursive: true });

const browser = await chromium.launch({
  channel: "chrome",
  headless: true,
});

const results = [];
try {
  for (const viewport of viewports) {
    results.push(await runViewport(browser, viewport));
  }
} finally {
  await browser.close();
}

console.log(JSON.stringify({ ok: true, results }, null, 2));

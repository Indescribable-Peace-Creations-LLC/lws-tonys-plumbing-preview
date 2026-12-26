import { describe, expect, it } from "vitest";
import { validateEstimate, type EstimateFields } from "./estimate";

const valid: EstimateFields = {
  name: "Jordan Hale",
  phone: "(253) 302-1840",
  email: "jordan@example.com",
  details: "Kitchen sink is leaking under the cabinet.",
};

describe("validateEstimate", () => {
  it("accepts a complete request with a common US phone format", () => {
    expect(validateEstimate(valid)).toEqual({});
  });

  it("requires a name of at least two characters after trim", () => {
    expect(validateEstimate({ ...valid, name: "  " }).name).toBeTruthy();
    expect(validateEstimate({ ...valid, name: "A" }).name).toBeTruthy();
  });

  it("accepts dashed and digit-only phone numbers and rejects short or lettered values", () => {
    expect(validateEstimate({ ...valid, phone: "253-302-1840" })).toEqual({});
    expect(validateEstimate({ ...valid, phone: "2533021840" })).toEqual({});
    expect(validateEstimate({ ...valid, phone: "253-302" }).phone).toBeTruthy();
    expect(validateEstimate({ ...valid, phone: "call me" }).phone).toBeTruthy();
  });

  it("requires a usable email address", () => {
    expect(validateEstimate({ ...valid, email: "" }).email).toBeTruthy();
    expect(validateEstimate({ ...valid, email: "not-an-email" }).email).toBeTruthy();
  });

  it("requires a job description of at least ten characters after trim", () => {
    expect(validateEstimate({ ...valid, details: "leak" }).details).toBeTruthy();
  });
});

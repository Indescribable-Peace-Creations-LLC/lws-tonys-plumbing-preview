import { business } from "../data/business";

const links = [
  { href: "#work", label: "Work" },
  { href: "#area", label: "Service area" },
  { href: "#estimate", label: "Estimate" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-line bg-stone">
      <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-2 md:flex-row md:items-center md:justify-between md:gap-6 md:px-8 md:py-4">
        <div className="flex items-center justify-between gap-4">
          <a
            href="#top"
            className="min-h-12 content-center text-[1.05rem] font-semibold tracking-tight text-ink no-underline"
          >
            {business.name}
          </a>
          <a
            href={business.phoneHref}
            className="inline-flex min-h-12 items-center rounded-sm bg-slate px-4 text-base font-semibold text-stone no-underline md:hidden"
          >
            Call {business.phoneDisplay}
          </a>
        </div>
        <nav aria-label="Primary" className="flex flex-wrap items-center gap-x-5 gap-y-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-12 min-w-12 items-center px-1 text-base text-ink no-underline hover:text-brass-deep"
            >
              {link.label}
            </a>
          ))}
          <a
            href={business.phoneHref}
            className="ml-auto hidden min-h-12 items-center rounded-sm bg-slate px-4 text-base font-semibold text-stone no-underline md:inline-flex"
          >
            Call {business.phoneDisplay}
          </a>
        </nav>
      </div>
    </header>
  );
}

import { business } from "../data/business";

export function Work() {
  return (
    <section id="work" className="bg-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-20 md:px-8 md:py-24">
        <h2 className="font-serif text-3xl leading-tight font-medium text-ink md:text-4xl">
          Residential and local plumbing
        </h2>
        <div className="max-w-xl space-y-6 text-lg leading-relaxed text-ink-soft">
          <p>
            The work is residential and local. If a home in the area needs a
            plumber, start with a call or a short written note. Include the town
            and what you are seeing, and Tony&apos;s Plumbing LLC can follow up
            from there.
          </p>
          <p>
            Call{" "}
            <a href={business.phoneHref} className="inline-flex min-h-12 items-center font-semibold text-ink">
              {business.phoneDisplay}
            </a>{" "}
            or email{" "}
            <a href={business.emailHref} className="inline-flex min-h-12 items-center font-semibold break-all text-ink">
              {business.email}
            </a>{" "}
            to talk through the job. You can also use the estimate form on this
            page to draft a note before you reach out.
          </p>
        </div>
      </div>
    </section>
  );
}

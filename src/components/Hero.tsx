import { business } from "../data/business";

export function Hero() {
  return (
    <section id="top" className="bg-stone">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-8 md:grid-cols-[minmax(0,1.35fr)_minmax(16rem,0.75fr)] md:items-end md:gap-16 md:px-8 md:py-20">
        <div className="max-w-2xl">
          <h1
            id="main-content"
            tabIndex={-1}
            className="font-serif text-[1.9rem] leading-[1.15] font-medium tracking-tight text-ink md:text-5xl"
          >
            Residential plumbing for homes in Graham and nearby Pierce County
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            Tony&apos;s Plumbing LLC is a residential and local plumbing contractor
            based in Graham. Call or send a note to talk through the job.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={business.phoneHref}
              className="inline-flex min-h-12 items-center justify-center rounded-sm bg-slate px-5 text-base font-semibold text-stone no-underline"
            >
              Call {business.phoneDisplay}
            </a>
            <a
              href="#estimate"
              className="inline-flex min-h-12 items-center justify-center rounded-sm border border-slate px-5 text-base font-semibold text-ink no-underline"
            >
              Request an estimate
            </a>
          </div>
        </div>
        <aside className="border-t-4 border-brass bg-slate px-6 py-7 text-stone md:mb-1">
          <p className="text-base leading-relaxed">
            {business.street}
            <br />
            {business.cityLine}
          </p>
          <p className="mt-5 text-base">
            <a href={business.phoneHref} className="inline-flex min-h-12 items-center text-stone underline-offset-4 hover:underline">
              {business.phoneDisplay}
            </a>
          </p>
          <p className="mt-2 text-base">
            <a href={business.emailHref} className="inline-flex min-h-12 items-center break-all text-stone underline-offset-4 hover:underline">
              {business.email}
            </a>
          </p>
          <p className="mt-6 text-base leading-relaxed text-stone-muted">{business.rating}</p>
        </aside>
      </div>
    </section>
  );
}

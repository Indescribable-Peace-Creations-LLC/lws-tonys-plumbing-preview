import { business } from "../data/business";

export function Footer() {
  return (
    <footer id="contact" className="bg-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-start md:px-8 md:py-20">
        <div>
          <h2 className="font-serif text-3xl leading-tight font-medium text-ink">
            Contact
          </h2>
          <address className="mt-6 space-y-1 text-lg not-italic leading-relaxed text-ink-soft">
            <p>
              {business.street}
              <br />
              {business.cityLine}
            </p>
            <p>
              <a href={business.phoneHref} className="inline-flex min-h-12 items-center text-ink">
                {business.phoneDisplay}
              </a>
            </p>
            <p>
              <a href={business.emailHref} className="inline-flex min-h-12 items-center break-all text-ink">
                {business.email}
              </a>
            </p>
            <p>
              <a
                href={business.facebook}
                className="inline-flex min-h-12 items-center text-ink"
                rel="noopener noreferrer"
                target="_blank"
              >
                Facebook
              </a>
            </p>
          </address>
        </div>
        <p className="max-w-sm text-base leading-relaxed text-ink-soft md:pt-12">
          This is a working website preview prepared for Tony&apos;s Plumbing LLC.
        </p>
      </div>
    </footer>
  );
}

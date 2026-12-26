import { business } from "../data/business";

export function Area() {
  return (
    <section id="area" className="bg-slate text-stone">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2 md:gap-20 md:px-8 md:py-24">
        <div>
          <h2 className="font-serif text-3xl leading-tight font-medium md:text-4xl">
            Serving Graham, Puyallup, and Spanaway
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-stone-muted">
            Tony&apos;s Plumbing LLC is based at {business.address}. The shop serves{" "}
            {business.area}.
          </p>
        </div>
        <div className="md:pt-2">
          <h2 className="font-serif text-3xl leading-tight font-medium md:text-4xl">
            Public reputation
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-stone-muted">
            {business.rating}.
          </p>
        </div>
      </div>
    </section>
  );
}

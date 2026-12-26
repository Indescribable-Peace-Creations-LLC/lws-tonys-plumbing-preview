import { business } from "../data/business";

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-stone-line bg-stone px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <div className="mx-auto flex max-w-6xl gap-3">
        <a
          href={business.phoneHref}
          className="inline-flex min-h-12 flex-1 items-center justify-center rounded-sm bg-slate px-3 text-base font-semibold text-stone no-underline"
        >
          Call {business.phoneDisplay}
        </a>
        <a
          href="#estimate"
          className="inline-flex min-h-12 flex-1 items-center justify-center rounded-sm border border-slate px-3 text-base font-semibold text-ink no-underline"
        >
          Request estimate
        </a>
      </div>
    </div>
  );
}

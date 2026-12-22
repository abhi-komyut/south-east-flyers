import Link from "next/link";

/** Phone-only bar fixed to the bottom of every page: call or quote, one thumb away. */
export default function MobileCallBar() {
  return (
    <div className="sticky bottom-0 z-30 flex gap-2.5 border-t border-line bg-white px-3.5 pt-2.5 pb-[max(10px,env(safe-area-inset-bottom))] sm:hidden">
      <a href="tel:0402824070" className="press flex min-h-[50px] flex-1 items-center justify-center rounded-btn border-2 border-ink text-base font-bold text-ink no-underline">
        Call us
      </a>
      <Link href="/contact" data-quote-cta className="press flex min-h-[50px] flex-[1.4] items-center justify-center rounded-btn bg-cta text-base font-bold text-ink no-underline">
        Get a free quote
      </Link>
    </div>
  );
}

import Link from "next/link";
import Image from "next/image";
import { PHONE_DISPLAY, PHONE_TEL } from "./landing";

/**
 * Editorial-premium homepage hero: a deep-teal canvas, oversized Lora display
 * type with one orange accent line, a hard-edged full-bleed walker photograph
 * on the right (no decorative gradients), a button-in-button quote CTA, and a
 * slow blurred reveal on load. Keeps the H1 keyword ("flyer distribution
 * Melbourne") and the real proof figures.
 */
export default function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-teal-deep text-white">
      {/* full-bleed photograph, right side on desktop (hard editorial split) */}
      <div className="absolute inset-y-0 right-0 hidden w-[44%] lg:block">
        <Image
          src="/images/redesign/walker-foot.jpg"
          alt="A South East Flyers walker posting a flyer into a letterbox on a sunny Melbourne street"
          fill
          sizes="44vw"
          priority
          className="object-cover object-[30%_center]"
        />
      </div>

      <div className="relative mx-auto flex min-h-[86vh] max-w-[1240px] flex-col justify-center gap-10 px-[clamp(20px,4vw,48px)] py-20">
        <div className="hero-ed flex max-w-[780px] flex-col gap-8">
          <h1 className="m-0 font-display font-medium tracking-[-0.03em] text-[clamp(44px,7.4vw,98px)] leading-[0.96]">
            Flyer distribution,
            <br />
            Melbourne.
            <br />
            <span className="text-cta-on-dark">Delivered by hand.</span>
          </h1>
          <p className="m-0 max-w-[540px] text-[clamp(17px,1.5vw,20px)] leading-relaxed text-white/80">
            Exclusive, GPS-tracked letterbox drops across Melbourne&rsquo;s south-east and east.
            Your flyer goes in on its own, never bundled. You print; we deliver, street by street.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              data-quote-cta
              className="group press inline-flex items-center gap-3 rounded-full bg-cta py-2 pl-7 pr-2 text-ink no-underline"
            >
              <span className="font-heading text-[17px] font-bold">Get a free quote</span>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink/15 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:scale-105">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
            <a
              href={PHONE_TEL}
              className="press inline-flex min-h-[56px] items-center rounded-full border border-white/40 px-7 font-heading font-semibold text-white no-underline [font-variant-numeric:tabular-nums] transition-colors hover:bg-white/10"
            >
              Call {PHONE_DISPLAY}
            </a>
          </div>
          <dl className="mt-1 flex flex-wrap items-center gap-x-9 gap-y-4 text-[15px] text-white/70">
            {[
              ["From $180", "per 1,000 flyers"],
              ["56", "suburbs covered"],
              ["100%", "GPS-tracked"],
            ].map(([value, label], i) => (
              <div key={label} className="flex items-center gap-9">
                {i > 0 && <span aria-hidden="true" className="hidden h-5 w-px bg-white/20 sm:block" />}
                <span className="flex items-baseline gap-2">
                  <dt className="font-display text-[23px] leading-none text-white [font-variant-numeric:tabular-nums]">{value}</dt>
                  <dd className="m-0">{label}</dd>
                </span>
              </div>
            ))}
          </dl>
        </div>

        {/* photograph for mobile/tablet, below the copy (no overlap, no scrim needed) */}
        <div className="relative -mx-[clamp(20px,4vw,48px)] h-[300px] overflow-hidden lg:hidden">
          <Image
            src="/images/redesign/walker-foot.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[30%_center]"
          />
        </div>
      </div>
    </section>
  );
}

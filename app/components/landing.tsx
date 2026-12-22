import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs, { type Crumb } from "./Breadcrumbs";
import Reveal from "./Reveal";
import LogoSlider from "./LogoSlider";

/**
 * Shared building blocks for SEO landing pages (suburb, industry, hub and
 * pricing pages). Each page supplies its own copy; these components only
 * keep layout, CTAs and the proof strip consistent.
 *
 * Content rules for every page live in docs/seo/sef-page-build-context.md.
 */

export const SITE_URL = "https://www.southeastflyers.com.au";
export const PHONE_DISPLAY = "0402 824 070";
export const PHONE_TEL = "tel:+61402824070";

const SITE_NAME = "South East Flyers and Marketing Solutions";
const OG_IMAGE = {
  url: `${SITE_URL}/og-logo.jpg`,
  width: 1200,
  height: 630,
  alt: SITE_NAME,
};

/**
 * Build a page's full metadata so Open Graph and Twitter always match the
 * page's own title, description and canonical URL, with a consistent site
 * name, locale, image and card type. Pass `absoluteTitle` when `title` is
 * already the complete title (otherwise " | South East Flyers" is appended
 * via the root template, and the full brandable title is used for OG/Twitter).
 */
export function buildMeta({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
}): Metadata {
  const url = `${SITE_URL}${path}`;
  const fullTitle = absoluteTitle ? title : `${title} | South East Flyers`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_AU",
      type,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${SITE_URL}/og-logo.jpg`],
    },
  };
}

const linkClass = "text-navy underline underline-offset-2 hover:text-teal-deep";

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={linkClass}>
      {children}
    </Link>
  );
}

/**
 * Split hero: breadcrumbs, Lora H1, lead, CTA + call button on the left;
 * a full-height photo on the right (stacks on mobile). Pass `rightSlot`
 * instead of `image` to swap the photo for custom content (the pricing
 * calculator card, or nothing for a text-only hero on Contact/Clients).
 */
export function PageHero({
  crumbs,
  h1,
  lead,
  tagline,
  ctaLabel = "Get a free quote",
  image,
  rightSlot,
  wide = false,
  ctas = true,
}: {
  crumbs?: Crumb[];
  h1: string;
  lead: React.ReactNode;
  tagline?: string;
  ctaLabel?: string;
  image?: { src: string; alt: string };
  rightSlot?: React.ReactNode;
  /** Homepage treatment: larger photo area and headline. */
  wide?: boolean;
  /** Set false when a QuoteBar follows the hero. */
  ctas?: boolean;
}) {

  if (rightSlot && !image) {
    return (
      <section className="bg-teal-deep text-white px-[clamp(20px,4vw,48px)] py-10 sm:py-[clamp(40px,5vw,64px)]">
        <div className="max-w-[1248px] mx-auto flex flex-col gap-10">
          {crumbs && <Breadcrumbs items={crumbs} />}
          <div className="flex flex-wrap gap-12 gap-x-20 items-center">
            <div className="hero-stagger flex-[1.1_1_440px] flex flex-col gap-6">
              <h1 className="m-0 font-display text-[clamp(40px,4.6vw,62px)] leading-[1.06]">
                {h1}
              </h1>
              <p className="m-0 text-[clamp(17px,1.4vw,19px)] leading-relaxed text-white/85 max-w-[520px]">{lead}</p>
              {tagline && <p className="m-0 font-heading font-semibold text-base text-cta-on-dark">{tagline}</p>}
              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact"
                  data-quote-cta
                  className="press inline-flex items-center min-h-[54px] px-[30px] rounded-btn bg-cta text-ink no-underline font-heading font-bold text-base hover:bg-cta-hover transition-colors"
                >
                  {ctaLabel}
                </Link>
                <a
                  href={PHONE_TEL}
                  className="press inline-flex items-center min-h-[54px] px-[26px] rounded-btn border border-white/55 text-white no-underline font-heading font-semibold text-base [font-variant-numeric:tabular-nums] hover:bg-white/10 transition-colors"
                >
                  Call {PHONE_DISPLAY}
                </a>
              </div>
            </div>
            <div className="flex-[1_1_400px]">{rightSlot}</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      {...(image ? { "data-hero-photo": "" } : {})}
      className={`relative overflow-clip bg-teal-deep text-white ${wide ? "hero-wide" : ""}`}
    >
      <div className="relative z-[1] px-[clamp(20px,4vw,48px)]">
        <div
          className={`mx-auto flex max-w-[1248px] flex-col justify-center ${
            image
              ? `pt-[clamp(128px,11vw,168px)] pb-12 min-[901px]:pb-[140px] ${wide ? "min-[901px]:min-h-[764px]" : "min-[901px]:min-h-[620px]"}`
              : "pt-[clamp(56px,6vw,88px)] pb-[clamp(72px,8vw,120px)]"
          }`}
        >
          <div className={`hero-stagger flex flex-col gap-6 ${wide ? "max-w-[720px]" : image ? "max-w-[600px]" : "max-w-[860px]"}`}>
            {crumbs && <Breadcrumbs items={crumbs} />}
            <h1
              className={`m-0 font-display leading-[1.0] ${
                wide ? "text-[clamp(38px,4.9vw,70px)]" : "text-[clamp(38px,4.7vw,68px)]"
              }`}
            >
              {h1}
            </h1>
            <p className={`m-0 text-white/90 ${wide ? "max-w-[600px] text-[17px] leading-[1.65]" : "max-w-[520px] text-[clamp(17px,1.45vw,21px)] leading-[1.55]"}`}>{lead}</p>
            {tagline && <p className="m-0 text-[17px] font-semibold">{tagline}</p>}
            {ctas && (
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  data-quote-cta
                  className="press inline-flex min-h-[56px] items-center rounded-btn bg-cta px-[28px] text-[17px] font-bold text-ink no-underline transition-colors hover:bg-cta-hover"
                >
                  {ctaLabel}
                </Link>
                <a
                  href={PHONE_TEL}
                  className="press inline-flex min-h-[56px] items-center rounded-btn border border-white/70 px-[24px] text-[17px] font-semibold text-white no-underline transition-colors [font-variant-numeric:tabular-nums] hover:bg-white/10"
                >
                  Call {PHONE_DISPLAY}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
      {image && (
        <>
          <div className="hero-photo overflow-hidden">
            <Image src={image.src} alt={image.alt} fill sizes={wide ? "(min-width: 901px) 88vw, 100vw" : "(min-width: 901px) 62vw, 100vw"} className="object-cover object-[50%_28%]" priority />
          </div>
          <div className="hero-scrim" aria-hidden="true" />
        </>
      )}
    </section>
  );
}

/**
 * White panel overlapping the hero below it by ~-80px. Pass exactly the
 * figures that should show; each gets a hairline border from the second
 * column on.
 */
export function FactsStrip({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <section aria-label="At a glance" className="relative z-[2] px-[clamp(20px,4vw,48px)]">
      <div className="max-w-[1248px] mx-auto -mt-[76px] bg-white rounded-card shadow-[0_24px_48px_-28px_rgba(4,60,60,0.45)] flex flex-wrap">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`px-[34px] py-9 flex flex-col gap-2 ${
              i === 0 ? "flex-[1.3_1_260px] bg-cream/55 rounded-l-card" : "flex-[1_1_230px] border-l border-line"
            }`}
          >
            <p className="m-0 font-display text-[clamp(40px,4.2vw,56px)] leading-[1] text-navy [font-variant-numeric:tabular-nums]">
              {s.value}
            </p>
            <p className="m-0 text-[15px] leading-snug text-muted">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Sitewide proof strip (docs/seo/sef-page-build-context.md, section 2a). */
/**
 * Editorial content section: H2 left, copy right (stacked on mobile), with a
 * hairline between sections. Pass `first` on the first section after a hero
 * or a coloured band to drop the hairline and get the larger top gap.
 */
export function Section({
  title,
  children,
  first = false,
}: {
  title: string;
  children: React.ReactNode;
  first?: boolean;
}) {
  return (
    <section className="px-[clamp(20px,4vw,48px)]">
      <Reveal
        className={`mx-auto grid max-w-[1248px] gap-x-[88px] gap-y-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] ${
          first ? "pt-[clamp(76px,8.4vw,124px)]" : "border-t border-line pt-[clamp(48px,5vw,76px)]"
        } pb-[clamp(48px,5vw,76px)]`}
      >
        <h2 className="m-0 font-display text-[clamp(28px,3vw,42px)] leading-[1.1]">{title}</h2>
        <div className="flex max-w-[68ch] flex-col gap-[18px] text-[18px] leading-[1.65] text-body">{children}</div>
      </Reveal>
    </section>
  );
}

/**
 * Tinted callout panel for cost breakdowns and "what you need to
 * provide" blocks: title + big figures on the left, a paragraph
 * on the right.
 */
export function Callout({
  title,
  figures,
  children,
}: {
  title: string;
  figures?: { value: string; label: string }[];
  children: React.ReactNode;
}) {
  return (
    <Reveal
      as="section"
      className="bg-cream rounded-card p-9 sm:p-16 flex flex-wrap gap-8 gap-x-[72px] items-start"
    >
      <div className="flex-[1_1_300px] flex flex-col gap-[22px]">
        <h2 className="m-0 font-display text-[clamp(28px,2.8vw,38px)] leading-[1.15]">{title}</h2>
        {figures && (
          <div className="flex flex-wrap gap-7 gap-x-12">
            {figures.map((f) => (
              <div key={f.label}>
                <p className="m-0 font-display text-[40px] leading-none text-navy [font-variant-numeric:tabular-nums]">
                  {f.value}
                </p>
                <p className="mt-2 mb-0 text-sm text-muted">{f.label}</p>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="flex-[1.6_1_440px] flex flex-col gap-4 text-[17px] leading-[1.75] text-body">{children}</div>
    </Reveal>
  );
}

/**
 * Tinted band of numbered steps, used for "How it works" and
 * service-specific process explanations. The numbering is legitimate
 * here since each list genuinely is an ordered sequence.
 */
export function StepsBand({
  title,
  steps,
}: {
  title: string;
  steps: { title: string; body: React.ReactNode }[];
}) {
  return (
    <section className="section-pad bg-cream px-[clamp(20px,4vw,48px)]">
      <div className="mx-auto flex max-w-[1248px] flex-col gap-[clamp(36px,4vw,56px)]">
        <h2 className="m-0 max-w-[760px] font-display text-[clamp(34px,4.3vw,60px)] leading-[1.04]">{title}</h2>
        <ol className="steps-row m-0 grid list-none gap-x-8 gap-y-9 p-0 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
          {steps.map((s, i) => (
            <li key={s.title} className="step-line flex flex-col gap-2.5 pt-[22px]">
              <span className="font-display text-[54px] leading-none text-navy">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="m-0 mt-2.5 text-[20px] font-semibold leading-[1.25]">{s.title}</h3>
              <p className="m-0 text-[17px] leading-[1.55] text-body">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="list-none m-0 p-0 flex flex-wrap gap-4 gap-x-8">
      {items.map((item, i) => (
        <li key={i} className="flex-[1_1_260px] flex gap-3 text-base leading-snug">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-navy shrink-0 mt-0.5" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Steps({ steps }: { steps: { title: string; body: React.ReactNode }[] }) {
  return (
    <ol className="space-y-4">
      {steps.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 80} className="flex gap-4">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-white text-sm font-semibold">
            {i + 1}
          </span>
          <div>
            <h3 className="font-heading font-semibold text-ink">{s.title}</h3>
            <p className="text-body">{s.body}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/**
 * Sitewide "how it works" block. Deliberately identical on every page and kept
 * short, so suburb and industry pages spend their words on page-specific facts.
 */
export function HowItWorks({
  title = "How it works",
  steps = [
    { title: "Tell us the area", body: "Streets, a radius or whole suburbs, plus quantity and start date." },
    { title: "Quote with a quick turnaround", body: "Letterbox count, total cost and timeline." },
    { title: "Send your printed flyers", body: "We distribute; we don't print." },
    { title: "We deliver and report", body: "Walkers and e-bike riders cover the route; you get the GPS map." },
  ],
}: {
  title?: string;
  steps?: { title: string; body: React.ReactNode }[];
} = {}) {
  return <StepsBand title={title} steps={steps} />;
}

/** Single-colour client logos, no labels, used on Home and the industries hub. */
// Heights are tuned for consistent OPTICAL weight, not identical pixels: wide
// wordmarks sit lower, compact badges/squares sit a little taller, all within a
// tight 24-40px band so no single mark dominates the row.
export const ALL_CLIENT_LOGOS: { src: string; alt: string; height: number }[] = [
  { src: "/images/redesign/logo-marshallwhite.png", alt: "Marshall White", height: 26 },
  { src: "/images/redesign/logo-mcgrath.png", alt: "McGrath", height: 28 },
  { src: "/images/redesign/logo-belle.png", alt: "Belle Property", height: 40 },
  { src: "/images/redesign/logo-barryplant.png", alt: "Barry Plant", height: 24 },
  { src: "/images/redesign/logo-buxton.png", alt: "Buxton", height: 28 },
  { src: "/images/redesign/logo-scottkim.png", alt: "Scott Kim Real Estate", height: 32 },
  { src: "/images/redesign/logo-raywhite.jpg", alt: "Ray White", height: 36 },
  { src: "/images/redesign/logo-highdental.png", alt: "High Dental Melbourne", height: 38 },
  { src: "/images/redesign/logo-stormshield.png", alt: "Storm Shield Roofing", height: 38 },
  { src: "/images/redesign/logo-apexroofing.png", alt: "Apex Roofing Melbourne", height: 38 },
  { src: "/images/redesign/logo-renovatepro.png", alt: "Renovate Pro", height: 30 },
  { src: "/images/redesign/logo-yellowbrickroad.png", alt: "YellowBrickRoad Home Loans", height: 30 },
  { src: "/images/redesign/logo-bubbles.jpg", alt: "Bubble's Dog Salon", height: 38 },
  { src: "/images/redesign/logo-chn.png", alt: "CHN Group", height: 34 },
];

export function LogoWall({
  heading = "Trusted by Melbourne agencies, clinics and trades",
  logos = ALL_CLIENT_LOGOS,
}: {
  heading?: string;
  logos?: { src: string; alt: string; height: number }[];
}) {
  return (
    <section aria-label={heading} className="pt-[clamp(56px,6vw,84px)]">
      <div className="px-[clamp(20px,4vw,48px)]">
        <p className="mx-auto mb-7 flex min-h-11 max-w-[1248px] items-center pr-16 font-semibold">
          <span>
            {heading}
          </span>
        </p>
      </div>
      <LogoSlider logos={logos} />
    </section>
  );
}

import { Children, cloneElement, isValidElement } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs, { type Crumb } from "./Breadcrumbs";
import Reveal from "./Reveal";
import LogoSlider from "./LogoSlider";
import RouteMap from "./RouteMap";
import SuburbHeroMap from "./SuburbHeroMap";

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

const PAD = "px-[clamp(20px,4vw,48px)]";

function HeroCtas({ label }: { label: string }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Link
        href="/contact"
        data-quote-cta
        className="press inline-flex min-h-[56px] items-center rounded-btn bg-cta px-[28px] text-[17px] font-bold text-ink no-underline transition-colors hover:bg-cta-hover"
      >
        {label}
      </Link>
      <a
        href={PHONE_TEL}
        className="press inline-flex min-h-[56px] items-center rounded-btn border border-white/70 px-[24px] text-[17px] font-semibold text-white no-underline transition-colors [font-variant-numeric:tabular-nums] hover:bg-white/10"
      >
        Call {PHONE_DISPLAY}
      </a>
    </div>
  );
}

/**
 * Page hero. Four treatments, picked from the props:
 * - `wide`: homepage, full-bleed photo.
 * - `map`: suburb pages, full-bleed map with the page's suburb lit up.
 * - `image`: services and industries, oversized headline over a photo and route map.
 * - neither: headline only, or with `rightSlot` in a panel overlapping the next section.
 */
export function PageHero({
  crumbs,
  h1,
  lead,
  tagline,
  ctaLabel = "Get a free quote",
  image,
  map,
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
  map?: { suburb?: string; alt: string };
  rightSlot?: React.ReactNode;
  wide?: boolean;
  /** Set false when a QuoteBar follows the hero. */
  ctas?: boolean;
}) {
  if (map || (wide && image)) {
    return (
      <section data-hero-photo="" className={`relative overflow-clip bg-teal-deep text-white ${wide ? "hero-wide" : "hero-suburb-map"}`}>
        <div className={`relative z-[1] ${PAD} ${map ? "pointer-events-none" : ""}`}>
          <div className={`mx-auto flex max-w-[1248px] flex-col justify-center pt-[clamp(128px,11vw,168px)] pb-12 ${wide ? "min-[901px]:min-h-[764px] min-[901px]:pb-[140px]" : "min-[901px]:min-h-[min(800px,94svh)] min-[901px]:pb-[88px]"}`}>
            <div className={`hero-stagger pointer-events-auto flex flex-col gap-6 ${wide ? "max-w-[720px]" : "max-w-[620px]"}`}>
              {crumbs && <Breadcrumbs items={crumbs} />}
              <h1 className={`m-0 font-display leading-[1.0] ${wide ? "text-[clamp(38px,4.9vw,70px)]" : "text-[clamp(42px,5.4vw,80px)]"}`}>{h1}</h1>
              <p className={`m-0 text-white/90 ${wide ? "max-w-[600px] text-[17px] leading-[1.65]" : "max-w-[500px] text-[clamp(17px,1.45vw,21px)] leading-[1.55]"}`}>{lead}</p>
              {tagline && <p className="m-0 text-[17px] font-semibold">{tagline}</p>}
              {ctas && <HeroCtas label={ctaLabel} />}
            </div>
          </div>
        </div>
        <div className="hero-photo overflow-hidden">
          {map ? (
            <SuburbHeroMap suburb={map.suburb} alt={map.alt} />
          ) : (
            <Image src={image!.src} alt={image!.alt} fill sizes="(min-width: 901px) 88vw, 100vw" className="object-cover object-[50%_28%]" priority />
          )}
        </div>
        <div className="hero-scrim" aria-hidden="true" />
      </section>
    );
  }

  const panel = image || rightSlot;
  return (
    <section className={`relative text-white ${PAD}`}>
      <div aria-hidden="true" className={`absolute inset-x-0 top-0 bg-teal-deep ${panel ? "bottom-[clamp(90px,13vw,200px)]" : "bottom-0"}`} />
      <div className={`relative mx-auto flex max-w-[1248px] flex-col gap-[clamp(36px,4vw,60px)] pt-[clamp(40px,4.4vw,68px)] ${panel ? "" : "pb-[clamp(72px,8vw,120px)]"}`}>
        <div className="hero-stagger flex flex-col gap-[clamp(24px,2.6vw,40px)]">
          {crumbs && <Breadcrumbs items={crumbs} />}
          <h1 className="m-0 max-w-[1248px] font-display text-[clamp(42px,6.6vw,96px)] leading-[0.98]">{h1}</h1>
          <div className="grid items-end gap-x-[72px] gap-y-7 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div className="flex max-w-[720px] flex-col gap-4">
              <p className="m-0 text-[clamp(17px,1.4vw,20px)] leading-[1.6] text-white/90">{lead}</p>
              {tagline && <p className="m-0 text-[17px] font-semibold">{tagline}</p>}
            </div>
            {ctas && <HeroCtas label={ctaLabel} />}
          </div>
        </div>
        {image && (
          <div className="hero-rise grid gap-[18px] md:grid-cols-[1.55fr_1fr]">
            <div className="relative h-[clamp(280px,36vw,500px)] overflow-hidden rounded-card">
              <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover object-[50%_30%]" priority />
            </div>
            <div className="route-stage hidden overflow-hidden rounded-card md:block">
              <RouteMap id="hero-route" decorative className="h-full w-full" />
            </div>
          </div>
        )}
        {!image && rightSlot && <div className="hero-rise">{rightSlot}</div>}
      </div>
    </section>
  );
}

/** Key figures in one ruled row under the hero. */
export function FactsStrip({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <section aria-label="At a glance" className={`${PAD} pt-[clamp(48px,5vw,76px)]`}>
      <div className="steps-row mx-auto grid max-w-[1248px] grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:gap-x-10">
        {stats.map((s) => (
          <div key={s.label} className="step-line flex flex-col gap-2 pt-5">
            <p className="m-0 font-display text-[clamp(28px,4.1vw,58px)] leading-[1] text-navy [font-variant-numeric:tabular-nums]">{s.value}</p>
            <p className="m-0 text-[16px] leading-snug text-muted">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

type SectionVariant = "lead" | "panel" | "panel-dark" | "wide" | "checks" | "open";
type SectionProps = {
  title: string;
  children: React.ReactNode;
  /** Kept for pages that mark their opening section; SectionGroup handles the layout. */
  first?: boolean;
  variant?: SectionVariant;
  photo?: { src: string; alt: string };
};

/** One H2 and its copy. Wrap runs of these in SectionGroup, which picks the layout. */
export function Section({ title, children, variant = "open", photo }: SectionProps) {
  if (variant === "lead") {
    return (
      <Reveal as="section" className="grid items-center gap-x-[clamp(40px,6vw,96px)] gap-y-9 md:col-span-2 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] pb-[clamp(20px,3vw,48px)]">
        {photo && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-card lg:aspect-[4/5]">
            <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 38vw, 100vw" className="drift object-cover" />
          </div>
        )}
        <div className={`flex flex-col gap-7 ${photo ? "" : "lg:col-span-2"}`}>
          <h2 className="m-0 font-display text-[clamp(34px,4.5vw,64px)] leading-[1.03]">{title}</h2>
          <div className="flex max-w-[62ch] flex-col gap-[18px] text-[18px] leading-[1.65] text-body">{children}</div>
        </div>
      </Reveal>
    );
  }
  if (variant === "panel" || variant === "panel-dark") {
    const dark = variant === "panel-dark";
    return (
      <Reveal as="section" className={`flex flex-col gap-6 rounded-card p-[clamp(26px,3.6vw,56px)] ${dark ? "on-dark bg-teal-deep text-white" : "bg-cream"}`}>
        <h2 className="m-0 font-display text-[clamp(28px,3vw,44px)] leading-[1.06]">{title}</h2>
        <div className={`flex flex-col gap-4 text-[17px] leading-[1.65] ${dark ? "text-[#D3E6E6]" : "text-body"}`}>{children}</div>
      </Reveal>
    );
  }
  if (variant === "checks") {
    return (
      <Reveal as="section" className="section-checks flex flex-col gap-[clamp(26px,3vw,44px)] py-[clamp(36px,4.4vw,68px)] md:col-span-2">
        <h2 className="m-0 max-w-[900px] font-display text-[clamp(32px,4.2vw,58px)] leading-[1.04]">{title}</h2>
        <div className="flex flex-col gap-6 text-[17px] leading-[1.6] text-body">{children}</div>
      </Reveal>
    );
  }
  return (
    <Reveal as="section" className={`flex flex-col gap-7 md:col-span-2 ${variant === "wide" ? "rounded-card bg-cream p-[clamp(26px,4.6vw,72px)]" : "py-[clamp(24px,3vw,48px)]"}`}>
      <h2 className="m-0 max-w-[900px] font-display text-[clamp(32px,4.2vw,58px)] leading-[1.04]">{title}</h2>
      <div className={`flex flex-col gap-[18px] text-[18px] leading-[1.65] text-body [&>p]:max-w-[72ch] ${variant === "wide" ? "wide-copy" : ""}`}>{children}</div>
    </Reveal>
  );
}

function has(node: React.ReactNode, test: (type: unknown) => boolean): boolean {
  return Children.toArray(node).some((c) => isValidElement(c) && test(c.type));
}

/**
 * Lays out a run of Sections: the first opens large beside a photo, checklists
 * go full width, and the rest pair up as light and dark panels. Copy stays in
 * source order.
 */
export function SectionGroup({ children, photo, lead = true }: { children: React.ReactNode; photo?: { src: string; alt: string }; lead?: boolean }) {
  const items = Children.toArray(children);
  const plain = (n: React.ReactNode) =>
    isValidElement<SectionProps>(n) && n.type === Section && !n.props.variant && !has(n.props.children, (t) => t !== "p");
  const out: React.ReactNode[] = [];
  let i = 0;
  while (i < items.length) {
    const n = items[i];
    if (!isValidElement<SectionProps>(n) || n.type !== Section || n.props.variant) {
      out.push(n);
    } else if (i === 0 && lead) {
      out.push(cloneElement(n, { variant: "lead", photo }));
    } else if (has(n.props.children, (t) => t === Bullets)) {
      out.push(cloneElement(n, { variant: "checks" }));
    } else if (plain(n) && plain(items[i + 1])) {
      out.push(cloneElement(n, { variant: "panel" }), cloneElement(items[i + 1] as typeof n, { variant: "panel-dark" }));
      i += 1;
    } else {
      out.push(cloneElement(n, { variant: plain(n) ? "wide" : "open" }));
    }
    i += 1;
  }
  return (
    <div className={`${PAD} section-pad`}>
      <div className="mx-auto grid max-w-[1248px] gap-[18px] md:grid-cols-2">{out}</div>
    </div>
  );
}

/** Closing panel over the Melbourne map, for "and nearby suburbs" and cross-links. */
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
    <Reveal as="section" className="on-dark relative isolate flex flex-col gap-[clamp(28px,3vw,44px)] overflow-hidden rounded-card bg-teal-deep p-[clamp(28px,5vw,80px)] text-white">
      <Image src="/images/redesign/melbourne-skyline.jpg" alt="" fill sizes="(min-width: 1248px) 1248px, 100vw" className="-z-10 object-cover opacity-70" />
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#053F3F_30%,rgba(5,63,63,0.55))]" />
      <h2 className="m-0 max-w-[860px] font-display text-[clamp(34px,4.6vw,66px)] leading-[1.02]">{title}</h2>
      {figures && (
        <div className="flex flex-wrap gap-7 gap-x-12">
          {figures.map((f) => (
            <div key={f.label}>
              <p className="m-0 font-display text-[40px] leading-none [font-variant-numeric:tabular-nums]">{f.value}</p>
              <p className="mt-2 mb-0 text-sm">{f.label}</p>
            </div>
          ))}
        </div>
      )}
      <div className="flex max-w-[66ch] flex-col gap-4 text-[18px] leading-[1.65] text-[#E3F0EF]">{children}</div>
    </Reveal>
  );
}

/**
 * Numbered steps. `row` is the homepage's four columns; the default splits the
 * band between a photo and the steps strung along a walking route.
 */
export function StepsBand({
  title,
  steps,
  layout = "route",
  photo = { src: "/images/redesign/delivery-real.jpg", alt: "A South East Flyers distributor delivering to a letterbox in Melbourne" },
}: {
  title: string;
  steps: { title: string; body: React.ReactNode }[];
  layout?: "row" | "route";
  photo?: { src: string; alt: string };
}) {
  if (layout === "row") {
    return (
      <section className={`section-pad bg-cream ${PAD}`}>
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
  return (
    <section className="grid bg-cream lg:grid-cols-2">
      <div className="relative isolate flex min-h-[420px] items-end overflow-hidden bg-teal-deep px-[clamp(20px,4vw,48px)] py-[clamp(32px,4vw,64px)] text-white lg:min-h-[720px] lg:pl-[max(48px,calc((100vw-1248px)/2))]">
        <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="drift -z-20 object-cover" />
        <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(5,63,63,0)_35%,rgba(3,40,40,0.92))]" />
        <h2 className="m-0 max-w-[520px] font-display text-[clamp(40px,5.2vw,76px)] leading-[1]">{title}</h2>
      </div>
      <div className="flex items-center px-[clamp(20px,4vw,48px)] py-[clamp(56px,6vw,96px)] lg:pl-[clamp(48px,6vw,96px)] lg:pr-[max(48px,calc((100vw-1248px)/2))]">
        <ol className="walk-steps m-0 flex list-none flex-col p-0">
          {steps.map((s, i) => (
            <li key={s.title} className="walk-step">
              <span className="walk-stop">{String(i + 1).padStart(2, "0")}</span>
              <div className="flex flex-col gap-2 pb-[clamp(32px,3.6vw,52px)]">
                <h3 className="m-0 font-display text-[clamp(23px,2vw,29px)] leading-[1.15]">{s.title}</h3>
                <p className="m-0 max-w-[46ch] text-[17px] leading-[1.6] text-body">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="bullets list-none m-0 p-0 grid gap-x-10 gap-y-4 sm:grid-cols-2">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-[17px] leading-[1.5]">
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
  photo,
}: {
  title?: string;
  steps?: { title: string; body: React.ReactNode }[];
  photo?: { src: string; alt: string };
} = {}) {
  return <StepsBand title={title} steps={steps} photo={photo} />;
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

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Fragment } from "react";
import {
  buildMeta,
  PageHero,
  FactsStrip,
  LogoWall,
  StepsBand,
  Section,
  TextLink,
} from "./components/landing";
import QuickQuoteForm from "./components/QuickQuoteForm";
import FAQSection from "./components/FAQSection";
import Reveal from "./components/Reveal";
import RouteMap from "./components/RouteMap";

export const metadata: Metadata = buildMeta({
  title:
    "Local Flyer Distribution | South East Flyers, Letterbox Distribution Melbourne",
  description:
    "Local flyer distribution in Melbourne's south-east and east. Exclusive, GPS-tracked letterbox drops, never bundled. From $180 per 1,000 flyers. Free quote.",
  path: "/",
  absoluteTitle: true,
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.southeastflyers.com.au/#localbusiness",
  name: "South East Flyers and Marketing Solutions",
  description:
    "Exclusive, GPS-tracked flyer distribution and letterbox drops across Melbourne's south-east and eastern suburbs. Never bundled.",
  url: "https://www.southeastflyers.com.au/",
  telephone: "+61402824070",
  image: "https://www.southeastflyers.com.au/og-logo.jpg",
  logo: "https://www.southeastflyers.com.au/logo.png",
  hasMap: "https://www.google.com/maps?cid=8544824952808222739",
  parentOrganization: { "@id": "https://www.southeastflyers.com.au/#organization" },
  sameAs: [
    "https://www.linkedin.com/company/south-east-flyers-and-marketing-solutions",
    "https://www.google.com/maps?cid=8544824952808222739",
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "18:00",
  },
  areaServed: {
    "@type": "Place",
    name: "South-east and eastern Melbourne",
    containedInPlace: { "@type": "City", name: "Melbourne", addressCountry: "AU" },
  },
  serviceType: [
    "Flyer Distribution",
    "Letterbox Drops",
    "Leaflet Distribution",
    "Pamphlet Distribution",
    "Letterbox Advertising",
    "Catalogue Distribution",
  ],
  knowsAbout: [
    "GPS tracked flyer distribution",
    "No junk mail compliant delivery",
    "Targeted letterbox distribution",
    "Real estate flyer distribution",
  ],
};

const GOOGLE_BUSINESS_PROFILE_URL = "https://www.google.com/maps?cid=8544824952808222739";

// Copied word for word from our Google Business Profile reviews -- do not edit the quote text.
const clientReviews: { quote: string; name: string }[] = [
  {
    quote:
      "We used South East Flyers & Marketing Solutions to distribute approximately 20,000 flyers for our window cleaning business across Kew, Toorak and Malvern. The results were fantastic. We received numerous quote requests following the letterbox drops, which generated enough work to keep us busy for approximately 45 days. Abhishek and his team were professional, reliable and easy to communicate with throughout the campaign. Highly recommend South East Flyers & Marketing Solutions to any local business looking for effective letterbox distribution and flyer marketing in Melbourne.",
    name: "pure shine",
  },
  {
    quote:
      "Best marketing and advertising solution and quality letter drops managed by Mr. Abhi. Highly recommended whether it's real-estate business or any trade promotion or any local or small businesses, provides good quotes and quality work at the same time. Highly Recommended",
    name: "Manav Patel",
  },
  {
    quote:
      "Excellent flyer distribution service! The team is professional, reliable and efficient. They provide quality letterbox drops and flyer distribution, ensuring flyers are delivered across the targeted areas on time. Great communication, attention to detail and a smooth overall experience. Highly recommended for anyone looking for a trustworthy flyer distribution service!",
    name: "Vrushii",
  },
];

const comparisonRows: { feature: string; bundled: string; sef: string }[] = [
  { feature: "In the letterbox", bundled: "Inside a pack of other ads", sef: "Your flyer, on its own" },
  { feature: "Starting quantity", bundled: "Often several thousand", sef: "1,000 flyers" },
  { feature: "Proof of delivery", bundled: "Rarely shown", sef: "GPS route map, every time" },
  { feature: "“No Junk Mail” signs", bundled: "Varies by walker", sef: "Always respected" },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        h1="South East Flyers: local flyer distribution for Melbourne's south-east and east"
        lead={
          <>
            South East Flyers is a local flyer distribution service for businesses across Melbourne&apos;s south-east and east, from Port Melbourne to Box Hill. Your flyer goes in on its own, never bundled with other advertisers, and every run is GPS-tracked, with a map of the streets covered. You supply the printed flyers; we deliver. Local flyer delivery starts at $180 per 1,000 flyers. Call 0402 824 070 or request a free quote. For <Link href="/services/letterbox-distribution" className="text-white underline underline-offset-2 hover:text-white/70">letterbox drops Melbourne</Link>, start here.
          </>
        }
        image={{ src: "/images/redesign/walker-foot.jpg", alt: "A South East Flyers walker posting a flyer into a letterbox on a sunny Melbourne street" }}
      />

      <FactsStrip
        stats={[
          { value: "From $180", label: "per 1,000 flyers*" },
          { value: "100%", label: "GPS-tracked delivery routes" },
          { value: "Never", label: "bundled with other advertisers" },
          { value: "56", label: "suburbs across the south-east" },
        ]}
      />

      <p className="max-w-[1144px] mx-auto px-[clamp(20px,4vw,48px)] pt-5 text-[13px] leading-snug text-muted">
        *Starting price for 1,000 flyers. Your quote depends on the suburbs and quantity you choose.
      </p>

      <LogoWall />

      {/* Client reviews, copied word for word from Google -- see clientReviews above */}
      <section aria-labelledby="reviews-title" className="py-[clamp(64px,8vw,104px)] px-[clamp(20px,4vw,48px)]">
        <div className="max-w-[1144px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <h2 id="reviews-title" className="m-0 font-display font-medium text-[clamp(34px,3.6vw,50px)] leading-[1.1] tracking-[-0.02em]">
              What our clients say
            </h2>
            <p className="m-0 text-[15px] text-muted">Word for word from our Google reviews.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {clientReviews.map((review) => (
              <figure
                key={review.name}
                className="flex h-full flex-col gap-4 rounded-card bg-cream p-7 sm:p-8"
              >
                <div className="flex items-center gap-1 text-cta" aria-label="Rated 5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2.5l2.72 5.86 6.43.62-4.84 4.28 1.4 6.3L12 16.9l-5.71 3.17 1.4-6.3L2.85 9.48l6.43-.62z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="m-0 text-[16px] leading-relaxed text-body line-clamp-[9]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3 pt-3">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy font-heading text-sm font-bold uppercase text-white"
                  >
                    {review.name.charAt(0)}
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="font-heading text-[15px] font-semibold text-ink">{review.name}</span>
                    <span className="mt-0.5 inline-flex items-center gap-1.5 text-[12px] text-muted">
                      <span aria-hidden="true" className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#4285F4] text-[8px] font-bold leading-none text-white">
                        G
                      </span>
                      Google review
                    </span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <Link
            href={GOOGLE_BUSINESS_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="arrow-link inline-flex items-center gap-2 font-heading font-semibold text-[15px] text-navy no-underline min-h-11 w-fit"
          >
            Read all our Google reviews
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Exclusive vs bundled comparison */}
      <section aria-labelledby="exclusive-title" className="bg-cream py-[clamp(80px,9vw,128px)] px-[clamp(20px,4vw,48px)]">
        <div className="max-w-[1144px] mx-auto flex flex-wrap gap-14 gap-x-20 items-center">
          <Reveal className="flex-[1_1_380px] flex flex-col gap-[22px]">
            <h2 id="exclusive-title" className="m-0 font-display font-medium text-[clamp(34px,3.6vw,50px)] leading-[1.1] tracking-[-0.02em]">
              Exclusive letterbox drops, never bundled
            </h2>
            <p className="m-0 text-[17px] leading-[1.7] text-body max-w-[470px]">
              Bundled drops put your flyer inside a pack of other advertisers&rsquo; catalogues. Ours go in by themselves, so the household sees your offer first and only.
            </p>
            <Link href="/services/letterbox-distribution" className="arrow-link inline-flex items-center gap-2 font-heading font-semibold text-[15px] text-navy no-underline min-h-11">
              How our letterbox drops work
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </Reveal>
          <Reveal delay={100} className="flex-[1.2_1_460px] bg-white rounded-card overflow-hidden ring-1 ring-line">
            {/* sm+ : three-column table */}
            <div className="hidden sm:grid grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)_minmax(0,1.05fr)] text-base leading-snug">
              <div className="px-4 sm:px-6 py-5 font-heading text-[13px] font-semibold text-muted">The difference</div>
              <div className="px-4 sm:px-6 py-5 font-heading text-[13px] font-semibold text-muted">Bundled drops</div>
              <div className="px-4 sm:px-6 py-5 font-heading text-[13px] font-bold text-white bg-navy">South East Flyers</div>
              {comparisonRows.map((row) => (
                <Fragment key={row.feature}>
                  <div className="px-4 sm:px-6 py-5 border-t border-line font-heading font-semibold">
                    {row.feature}
                  </div>
                  <div className="px-4 sm:px-6 py-5 border-t border-line text-muted">
                    {row.bundled}
                  </div>
                  <div className="px-4 sm:px-6 py-5 border-t border-line bg-navy/[0.09] text-ink font-medium">
                    <span className="flex gap-2">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-navy shrink-0 mt-0.5" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                      <span>{row.sef}</span>
                    </span>
                  </div>
                </Fragment>
              ))}
            </div>
            {/* mobile : stacked "theirs vs yours" per row */}
            <div className="sm:hidden divide-y divide-line">
              {comparisonRows.map((row) => (
                <div key={row.feature} className="flex flex-col gap-3 p-5">
                  <p className="m-0 font-heading font-semibold text-ink">{row.feature}</p>
                  <div className="flex flex-col gap-2 text-[15px] leading-snug">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="shrink-0 font-heading text-[12px] font-semibold text-muted">Bundled drops</span>
                      <span className="text-right text-muted">{row.bundled}</span>
                    </div>
                    <div className="flex items-baseline justify-between gap-3 rounded-input bg-navy/[0.09] px-3 py-2.5">
                      <span className="shrink-0 font-heading text-[12px] font-bold text-navy">South East Flyers</span>
                      <span className="flex items-baseline gap-1.5 text-right font-medium text-ink">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0 translate-y-0.5 text-navy" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                        {row.sef}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* GPS proof */}
      <section aria-labelledby="gps-title" className="py-[clamp(80px,9vw,128px)] px-[clamp(20px,4vw,48px)]">
        <div className="max-w-[1144px] mx-auto flex flex-wrap gap-14 gap-x-[88px] items-center">
          <RouteMap className="flex-[1.15_1_440px]" />
          <Reveal delay={100} className="flex-[1_1_380px] flex flex-col gap-[22px]">
            <h2 id="gps-title" className="m-0 font-display font-medium text-[clamp(34px,3.6vw,50px)] leading-[1.1] tracking-[-0.02em]">
              Proof of delivery, street by street
            </h2>
            <p className="m-0 text-[17px] leading-[1.7] text-body max-w-[460px]">
              Every walker records their route on Strava. When the run is finished, you get the map and a summary, so you know exactly where your budget went.
            </p>
            <ul className="list-none m-0 mt-1.5 p-0 flex flex-col gap-3.5">
              {["A route map for every run", "The streets and suburbs covered"].map((item) => (
                <li key={item} className="flex gap-3.5 items-start text-base leading-snug">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-navy shrink-0 mt-px" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9.5" />
                    <path d="M8 12.5l2.6 2.5L16 9.5" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/services/gps-tracked-flyer-distribution" className="arrow-link inline-flex items-center gap-2 font-heading font-semibold text-[15px] text-navy no-underline min-h-11">
              See how GPS tracking works
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Proof of results */}
      <section aria-labelledby="results-title" className="bg-cream py-[clamp(80px,9vw,128px)] px-[clamp(20px,4vw,48px)]">
        <div className="max-w-[1144px] mx-auto flex flex-col gap-11">
          <Reveal className="flex flex-col gap-4 max-w-[640px]">
            <h2 id="results-title" className="m-0 font-display font-medium text-[clamp(34px,3.6vw,50px)] leading-[1.1] tracking-[-0.02em]">
              Proof it still works
            </h2>
            <p className="m-0 text-[17px] leading-[1.7] text-body">
              Letterbox marketing still earns its place. Australians still check their letterboxes, every run is GPS-tracked,
              and No Junk Mail signs are always respected.
            </p>
          </Reveal>
          <div className="flex flex-wrap gap-10 gap-x-14">
            {[
              {
                value: "83%",
                title: "of Australians check their letterbox daily.",
                body: "And 42% bought something because of letterbox advertising in the past 12 months (Australia Post research, 2014).",
              },
              {
                value: "100%",
                title: "of runs GPS-tracked in Strava.",
                body: "Every walker records the route in Strava, and you get the map and a drop summary after each run.",
              },
              {
                value: "Always",
                title: "No Junk Mail signs respected.",
                body: "We skip every letterbox with a No Junk Mail or No Advertising sign, so your flyer only reaches willing households.",
              },
            ].map((item, i) => (
              <Reveal key={item.value} delay={i * 80} className="flex-[1_1_300px] flex flex-col gap-3 pt-6 border-t border-line">
                <p className="m-0 font-display font-medium text-[clamp(34px,3.2vw,44px)] leading-none text-navy [font-variant-numeric:tabular-nums]">
                  {item.value}
                </p>
                <h3 className="m-0 font-heading font-semibold text-lg leading-snug">{item.title}</h3>
                <p className="m-0 text-base leading-relaxed text-body">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team gallery */}
      <section aria-labelledby="team-title" className="px-[clamp(20px,4vw,48px)] pb-[clamp(80px,9vw,128px)]">
        <div className="max-w-[1144px] mx-auto flex flex-col gap-11">
          <Reveal className="flex flex-col gap-4 max-w-[640px]">
            <h2 id="team-title" className="m-0 font-display font-medium text-[clamp(34px,3.6vw,50px)] leading-[1.1] tracking-[-0.02em]">
              Real people on Melbourne footpaths
            </h2>
            <p className="m-0 text-[17px] leading-[1.7] text-body">
              Walkers and e-bike riders cover the bayside, inner-south and eastern suburbs, from Port Melbourne out to Box Hill.
            </p>
          </Reveal>
          <div className="flex flex-wrap gap-5">
            <Reveal as="figure" className="group flex-[2_1_460px] flex flex-col gap-3">
              <div className="rounded-card overflow-hidden h-[540px]">
                <Image src="/images/redesign/walker-ebike.jpg" alt="An e-bike distributor stopping at a letterbox on a quiet residential street" width={920} height={540} className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]" />
              </div>
              <figcaption className="text-sm text-muted">E-bike riders for fast, wide suburb coverage</figcaption>
            </Reveal>
            <div className="flex-[1_1_280px] flex flex-col gap-5">
              <Reveal as="figure" delay={80} className="group flex flex-col gap-3">
                <div className="rounded-card overflow-hidden h-[238px]">
                  <Image src="/images/redesign/letterbox-hand.jpg" alt="A hand posting a real estate flyer into a steel letterbox" width={460} height={238} className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]" />
                </div>
                <figcaption className="text-sm text-muted">One flyer per letterbox</figcaption>
              </Reveal>
              <Reveal as="figure" delay={160} className="group flex flex-col gap-3">
                <div className="rounded-card overflow-hidden h-[238px]">
                  <Image src="/images/redesign/walker-street.jpg" alt="A walker checking his flyers beside a brick letterbox on a leafy street" width={460} height={238} className="w-full h-full object-cover object-[50%_35%] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]" />
                </div>
                <figcaption className="text-sm text-muted">Walkers, street by street</figcaption>
              </Reveal>
            </div>
            <Reveal as="figure" delay={240} className="group flex-[1_1_240px] flex flex-col gap-3">
              <div className="rounded-card overflow-hidden h-[540px]">
                <Image src="/images/redesign/delivery-real.jpg" alt="A South East Flyers distributor delivering to a brick letterbox on a Melbourne footpath" width={460} height={540} className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]" />
              </div>
              <figcaption className="text-sm text-muted">On the job in Melbourne&rsquo;s south-east</figcaption>
            </Reveal>
          </div>
        </div>
      </section>

      <StepsBand
        title="From quote to GPS report in four steps"
        steps={[
          { title: "Tell us your suburbs", body: "Choose suburbs or streets. We'll suggest the areas most likely to respond to your offer." },
          { title: "Hand over your flyers", body: "You print, so you keep control of design and stock. We plan the walks around your quantity." },
          { title: "We deliver on foot and e-bike", body: "Distribution starts within 3 to 5 business days, or within 48 hours when it's urgent." },
          { title: "You get the GPS report", body: "Route maps, streets covered and drops completed, ready for planning your next campaign." },
        ]}
      />

      {/* Industries teaser */}
      <section aria-labelledby="industries-title" className="bg-cream py-[clamp(80px,9vw,128px)] px-[clamp(20px,4vw,48px)]">
        <div className="max-w-[1144px] mx-auto flex flex-col gap-12">
          <Reveal>
            <h2 id="industries-title" className="m-0 font-display font-medium text-[clamp(34px,3.6vw,50px)] leading-[1.1] tracking-[-0.02em] max-w-[640px]">
              Flyer distribution for Melbourne&rsquo;s local businesses
            </h2>
          </Reveal>
          <div className="flex flex-wrap gap-7">
            <Reveal as="div" className="group flex-[1.45_1_400px]">
              <Link href="/industries/real-estate" className="flex flex-col gap-[18px] no-underline text-ink">
                <div className="rounded-card overflow-hidden h-[520px]">
                  <Image src="/images/redesign/ind-realestate.jpg" alt="A real estate agent standing in front of a For Sale sign" width={700} height={520} className="w-full h-full object-cover object-[50%_30%] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="m-0 font-heading font-semibold text-xl transition-colors group-hover:text-navy">Real estate</h3>
                  <p className="m-0 text-base leading-snug text-body max-w-[440px]">Just listed, just sold and appraisal drops around every listing, timed to your open homes.</p>
                </div>
              </Link>
            </Reveal>
            <div className="flex-[1_1_300px] flex flex-col gap-7">
              <Reveal as="div" delay={80} className="group">
                <Link href="/industries/home-services" className="flex gap-5 items-start flex-wrap no-underline text-ink">
                  <div className="flex-[0_0_168px] h-[210px] rounded-card overflow-hidden">
                    <Image src="/images/redesign/ind-trades.jpg" alt="A roofer in hi-vis working on a tiled Melbourne roof" width={168} height={210} className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]" />
                  </div>
                  <div className="flex-[1_1_160px] flex flex-col gap-2 pt-1.5">
                    <h3 className="m-0 font-heading font-semibold text-lg transition-colors group-hover:text-navy">Trades and home services</h3>
                    <p className="m-0 text-base leading-snug text-body">Roofers, plumbers and electricians reaching the streets they already work in.</p>
                  </div>
                </Link>
              </Reveal>
              <Reveal as="div" delay={160} className="group">
                <Link href="/industries/healthcare" className="flex gap-5 items-start flex-wrap no-underline text-ink">
                  <div className="flex-[0_0_168px] h-[210px] rounded-card overflow-hidden">
                    <Image src="/images/redesign/ind-health.jpg" alt="A dentist in her clinic" width={168} height={210} className="w-full h-full object-cover object-[50%_25%] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]" />
                  </div>
                  <div className="flex-[1_1_160px] flex flex-col gap-2 pt-1.5">
                    <h3 className="m-0 font-heading font-semibold text-lg transition-colors group-hover:text-navy">Healthcare</h3>
                    <p className="m-0 text-base leading-snug text-body">Dental and allied health clinics introducing themselves to nearby households.</p>
                  </div>
                </Link>
              </Reveal>
              <Link href="/industries" className="arrow-link inline-flex items-center gap-2 font-heading font-semibold text-[15px] text-navy no-underline min-h-11">
                All industries we work with
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="pt-14">
        <Section title="Local flyer delivery, planned around your suburbs" first>
          <p>
            If you need local flyer delivery rather than a city-wide run, tell us the suburbs or streets that matter. We plan the walk, deliver to those letterboxes only, and send you the GPS report afterwards. To check your area, see the <TextLink href="/melbourne/flyer-distribution-melbourne">suburbs we cover</TextLink>, or jump to <TextLink href="/melbourne/flyer-distribution-brighton">Brighton</TextLink>, <TextLink href="/melbourne/flyer-distribution-kew">Kew</TextLink>, <TextLink href="/melbourne/flyer-distribution-glen-waverley">Glen Waverley</TextLink> or <TextLink href="/melbourne/flyer-distribution-box-hill">Box Hill</TextLink>. Have pamphlets or brochures instead of a single-sheet flyer? See <TextLink href="/services/pamphlet-delivery">pamphlet delivery</TextLink>.
          </p>
        </Section>
      </div>

      <QuickQuoteForm
        heading="Get a quote with a quick turnaround"
        lead="Tell us where and how many. We'll send pricing, a coverage map and a timeline. No obligation."
      />

      <FAQSection
        title="Questions we hear every week"
        subtitle={
          <>
            Something else on your mind? Call <a href="tel:0402824070" className="text-navy [font-variant-numeric:tabular-nums]">0402 824 070</a>.
          </>
        }
        items={[
          {
            question: "Which suburbs do you cover?",
            answer: "Anywhere between Port Melbourne and Box Hill, including St Kilda, Brighton, Caulfield, Bentleigh, Glen Waverley, Kew and Camberwell. See every suburb on our Melbourne page.",
          },
          {
            question: "How does GPS tracking work?",
            answer: "Each distributor records their route in Strava. After the campaign you receive a report with the streets covered and a map of the route.",
          },
          {
            question: "Do you print the flyers too?",
            answer: "No. We specialise in distribution. You supply the printed flyers and we get them into the right letterboxes.",
          },
        ]}
      />
    </>
  );
}

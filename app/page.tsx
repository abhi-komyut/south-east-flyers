import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { buildMeta, PageHero, LogoWall, StepsBand, JsonLd } from "./components/landing";
import QuoteBar from "./components/QuoteBar";
import QuickQuoteForm from "./components/QuickQuoteForm";
import FAQSection from "./components/FAQSection";
import Reveal from "./components/Reveal";
import Reviews from "./components/Reviews";
import RouteMap from "./components/RouteMap";
import SuburbFinder from "./components/SuburbFinder";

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

const comparisonRows: { feature: string; bundled: string; sef: string }[] = [
  { feature: "In the letterbox", bundled: "Inside a pack of other ads", sef: "Your flyer, on its own" },
  { feature: "Starting quantity", bundled: "Often several thousand", sef: "1,000 flyers" },
  { feature: "Proof of delivery", bundled: "Rarely shown", sef: "GPS route map, every time" },
  { feature: "“No Junk Mail” signs", bundled: "Varies by walker", sef: "Always respected" },
];

const facts = [
  { value: "From $180", label: "per 1,000 flyers*" },
  { value: "100%", label: "GPS-tracked delivery routes" },
  { value: "Never", label: "bundled with other advertisers" },
  { value: "56", label: "suburbs across the south-east" },
];

const results = [
  { value: "83%", title: "of Australians check their letterbox daily.", body: "And 42% bought something because of letterbox advertising in the past 12 months (Australia Post research, 2014)." },
  { value: "100%", title: "of runs GPS-tracked in Strava.", body: "Every walker records the route in Strava, and you get the map and a drop summary after each run." },
  { value: "Always", title: "No Junk Mail signs respected.", body: "We skip every letterbox with a No Junk Mail or No Advertising sign, so your flyer only reaches willing households." },
];

const team = [
  { src: "/images/redesign/ebike-lg.jpg", alt: "An e-bike distributor stopping at a letterbox on a quiet residential street", caption: "E-bike riders for fast, wide suburb coverage", className: "max-lg:min-h-[380px] sm:col-span-2 lg:row-span-2", pos: "object-[50%_40%]" },
  { src: "/images/redesign/letterbox-close.jpg", alt: "A hand posting a real estate flyer into a steel letterbox", caption: "One flyer per letterbox", className: "sm:col-span-2", pos: "object-[50%_40%]" },
  { src: "/images/redesign/walker-street.jpg", alt: "A walker checking his flyers beside a brick letterbox on a leafy street", caption: "Walkers, street by street", className: "", pos: "object-[60%_35%]" },
  { src: "/images/redesign/delivery-real.jpg", alt: "A South East Flyers distributor delivering to a brick letterbox on a Melbourne footpath", caption: "On the job in Melbourne\u2019s south-east", className: "", pos: "object-[50%_45%]" },
];

const industries = [
  { href: "/industries/real-estate", src: "/images/redesign/ind-realestate-crop.jpg", alt: "A real estate agent outside a home", title: "Real estate", body: "Just listed, just sold and appraisal drops around every listing, timed to your open homes." },
  { href: "/industries/home-services", src: "/images/redesign/ind-trades-crop.jpg", alt: "A roofer in hi-vis on a tiled roof", title: "Trades and home services", body: "Roofers, plumbers and electricians reaching the streets they already work in." },
  { href: "/industries/healthcare", src: "/images/redesign/ind-health-crop.jpg", alt: "A dentist in her clinic", title: "Healthcare", body: "Dental and allied health clinics introducing themselves to nearby households." },
];

const H2 = "m-0 font-display text-[clamp(34px,4.3vw,60px)] leading-[1.04]";
const LINK = "inline-flex min-h-11 items-center font-semibold underline underline-offset-4";
const GUTTER = "px-[clamp(20px,4vw,48px)]";

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLd} />

      <PageHero
        wide
        ctas={false}
        h1="South East Flyers: local flyer distribution for Melbourne's south-east and east"
        lead={
          <>
            South East Flyers is a local flyer distribution service for businesses across Melbourne&apos;s south-east and east, from Port Melbourne to Box Hill. Your flyer goes in on its own, never bundled with other advertisers, and every run is GPS-tracked, with a map of the streets covered. You supply the printed flyers; we deliver. Local flyer delivery starts at $180 per 1,000 flyers. Call 0402 824 070 or request a free quote. For <Link href="/services/letterbox-distribution" className="text-white underline underline-offset-2 hover:text-white/70">letterbox drops Melbourne</Link>, start here.
          </>
        }
        image={{ src: "/images/redesign/hero-street.jpg", alt: "A walker checking his flyers beside a brick letterbox on a leafy street" }}
      />
      <QuoteBar />

      <LogoWall />

      {/* Exclusive vs bundled */}
      <section aria-labelledby="exclusive-title" className={`section-pad ${GUTTER}`}>
        <div className="mx-auto flex max-w-[1248px] flex-col gap-[clamp(48px,5vw,72px)]">
          <div className="grid items-center gap-x-20 gap-y-11 lg:grid-cols-2">
            <div className="flex flex-col gap-[22px]">
              <h2 id="exclusive-title" className="m-0 font-display text-[clamp(33px,3.6vw,52px)] leading-[1.04]">
                Exclusive letterbox drops, never bundled
              </h2>
              <p className="m-0 max-w-[520px] text-[19px] leading-[1.55] text-body">
                Bundled drops put your flyer inside a pack of other advertisers&rsquo; catalogues. Ours go in by themselves, so the household sees your offer first and only.
              </p>
              <Link href="/services/letterbox-distribution" className={`${LINK} self-start text-navy hover:text-teal-deep`}>
                How our letterbox drops work
              </Link>
            </div>
            <table className="w-full border-separate border-spacing-0 text-left text-[16px] leading-[1.4] sm:text-[17px]">
              <thead>
                <tr>
                  <th scope="col" className="w-[30%] border-b border-line py-[18px] pr-3 font-semibold text-muted">The difference</th>
                  <th scope="col" className="w-[37%] border-b border-line bg-navy px-3 py-[18px] font-semibold text-white sm:px-5">South East Flyers</th>
                  <th scope="col" className="w-[33%] border-b border-line py-[18px] pl-3 font-semibold text-body sm:pl-5">Bundled drops</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.feature} className="align-top">
                    <th scope="row" className="border-b border-line py-[22px] pr-3 font-medium text-body sm:pr-5">{row.feature}</th>
                    <td className="border-b border-line bg-navy/[0.08] px-3 py-[22px] font-semibold sm:px-5">{row.sef}</td>
                    <td className="border-b border-line py-[22px] pl-3 text-body sm:pl-5">{row.bundled}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <dl className="m-0 grid grid-cols-2 gap-x-7 gap-y-8 border-t border-field-border pt-9 lg:grid-cols-4">
            {facts.map((f, i) => (
              <Reveal key={f.label} delay={i * 90} className="flex flex-col-reverse justify-end gap-2.5">
                <dt className="max-w-[210px] text-[17px] leading-[1.4] text-body">{f.label}</dt>
                <dd className="m-0 font-display text-[clamp(38px,4.6vw,66px)] leading-[0.98] text-navy">{f.value}</dd>
              </Reveal>
            ))}
          </dl>
          <p className="-mt-6 mb-0 text-[14px] leading-snug text-muted">
            *Starting price for 1,000 flyers. Your quote depends on the suburbs and quantity you choose.
          </p>
        </div>
      </section>

      <div className="-mt-[clamp(40px,5vw,72px)]">
        <Reviews />
      </div>

      {/* GPS proof */}
      <section aria-labelledby="gps-title" className={`section-pad bg-teal-deep text-white ${GUTTER}`}>
        <div className="mx-auto grid max-w-[1248px] items-center gap-x-[88px] gap-y-14 lg:grid-cols-2">
          <div className="relative">
            <div className="w-full overflow-clip rounded-card sm:w-[86%]">
              <Image src="/images/redesign/delivery-real.jpg" alt="A South East Flyers walker posting a flyer into a brick letterbox at number 51" width={736} height={1308} sizes="(min-width: 1024px) 500px, 100vw" className="drift aspect-[1/1.06] w-full object-cover" />
            </div>
            <figure className="route-stage m-0 mt-4 w-full rounded-card bg-white p-3.5 text-ink shadow-[0_30px_60px_-20px_rgba(0,20,20,0.7)] sm:absolute sm:right-0 sm:bottom-9 sm:mt-0 sm:w-[54%]">
              <RouteMap id="proof-route" className="h-auto w-full" />
              <figcaption className="px-1 pt-3 pb-0.5 text-[15px] leading-snug">
                Sample route · recorded on Strava
              </figcaption>
            </figure>
          </div>
          <div className="flex max-w-[540px] flex-col gap-6">
            <h2 id="gps-title" className={H2}>Proof of delivery, street by street</h2>
            <p className="m-0 text-[20px] leading-[1.55] text-[#D3E6E6]">
              Every walker records their route on Strava. When the run is finished you get the map and a summary, so you know exactly where your budget went.
            </p>
            <ul className="m-0 list-none p-0 text-[18px]">
              {["A route map for every run", "The streets and suburbs covered"].map((t) => (
                <li key={t} className="border-t border-white/20 py-4 last:border-b">{t}</li>
              ))}
            </ul>
            <Link href="/services/gps-tracked-flyer-distribution" className={`${LINK} self-start text-white hover:text-white/80`}>
              See how GPS tracking works
            </Link>
          </div>
        </div>
      </section>

      {/* Proof of results */}
      <section aria-labelledby="results-title" className={`section-pad ${GUTTER}`}>
        <div className="mx-auto flex max-w-[1248px] flex-col gap-[clamp(40px,4.4vw,64px)]">
          <div className="flex max-w-[700px] flex-col gap-5">
            <h2 id="results-title" className={H2}>Proof it still works</h2>
            <p className="m-0 text-[19px] leading-[1.6] text-body">
              Letterbox marketing still earns its place. Australians still check their letterboxes, every run is GPS-tracked, and No Junk Mail signs are always respected.
            </p>
          </div>
          <div className="steps-row grid gap-x-10 gap-y-10 md:grid-cols-3">
            {results.map((item) => (
              <div key={item.value} className="step-line flex flex-col gap-3 pt-6">
                <p className="m-0 font-display text-[clamp(44px,5vw,72px)] leading-none text-navy">{item.value}</p>
                <h3 className="m-0 text-[20px] font-semibold leading-snug">{item.title}</h3>
                <p className="m-0 text-[17px] leading-[1.55] text-body">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team gallery */}
      <section aria-labelledby="team-title" className={`section-pad bg-cream ${GUTTER}`}>
        <div className="mx-auto flex max-w-[1248px] flex-col gap-[clamp(32px,3.6vw,52px)]">
          <div className="flex max-w-[760px] flex-col gap-5">
            <h2 id="team-title" className={H2}>Real people on Melbourne footpaths</h2>
            <p className="m-0 text-[19px] leading-[1.6] text-body">
              Walkers and e-bike riders cover the bayside, inner-south and eastern suburbs, from Port Melbourne out to Box Hill.
            </p>
          </div>
          <div className="grid gap-[18px] sm:grid-cols-2 lg:auto-rows-[300px] lg:grid-cols-4">
            {team.map((t) => (
              <figure key={t.src} className={`tile wipe relative m-0 flex min-h-[260px] flex-col justify-end overflow-hidden rounded-card bg-teal-deep text-white ${t.className}`}>
                <Image src={t.src} alt={t.alt} fill sizes="(min-width: 1024px) 620px, 100vw" className={`object-cover ${t.pos}`} />
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-b from-teal-deep/0 to-[#032828]/90" />
                <figcaption className="relative p-[clamp(16px,1.8vw,26px)] text-[18px] font-semibold leading-snug">{t.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section aria-labelledby="industries-title" className={`section-pad ${GUTTER}`}>
        <div className="mx-auto flex max-w-[1248px] flex-col gap-12">
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
            <h2 id="industries-title" className={`${H2} max-w-[700px]`}>Flyer distribution for Melbourne&rsquo;s local businesses</h2>
            <Link href="/industries" className={`${LINK} text-navy hover:text-teal-deep`}>All industries we work with</Link>
          </div>
          <div className="grid gap-x-7 gap-y-10 md:grid-cols-3">
            {industries.map((ind) => (
              <Link key={ind.href} href={ind.href} className="tile group flex flex-col gap-5 text-ink no-underline">
                <span className="wipe block overflow-hidden rounded-card">
                  <Image src={ind.src} alt={ind.alt} width={720} height={706} sizes="(min-width: 768px) 400px, 100vw" className="aspect-[1/0.98] w-full object-cover" />
                </span>
                <span className="flex flex-col gap-1.5">
                  <span className="text-[21px] font-semibold underline decoration-field-border underline-offset-4 group-hover:decoration-navy">{ind.title}</span>
                  <span className="max-w-[380px] text-[17px] leading-[1.5] text-body">{ind.body}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <StepsBand
        layout="row"
        title="From quote to GPS report in four steps"
        steps={[
          { title: "Tell us your suburbs", body: "Choose suburbs or streets. We'll suggest the areas most likely to respond to your offer." },
          { title: "Hand over your flyers", body: "You print, so you keep control of design and stock. We plan the walks around your quantity." },
          { title: "We deliver on foot and e-bike", body: "Distribution starts within 3 to 5 business days, or within 48 hours when it's urgent." },
          { title: "You get the GPS report", body: "Route maps, streets covered and drops completed, ready for planning your next campaign." },
        ]}
      />

      {/* Suburbs */}
      <section aria-labelledby="suburbs-title" className={`section-pad relative bg-teal-deep text-white ${GUTTER}`}>
        <div className="relative mx-auto flex max-w-[1248px] flex-col gap-11">
          <SuburbFinder
            title="Local flyer delivery, planned around your suburbs"
            intro={
              <>
                If you need local flyer delivery rather than a city-wide run, tell us the suburbs or streets that matter. We plan the walk, deliver to those letterboxes only, and send you the GPS report afterwards. To check your area, see the <Link href="/melbourne/flyer-distribution-melbourne">suburbs we cover</Link>, or jump to <Link href="/melbourne/flyer-distribution-brighton">Brighton</Link>, <Link href="/melbourne/flyer-distribution-kew">Kew</Link>, <Link href="/melbourne/flyer-distribution-glen-waverley">Glen Waverley</Link> or <Link href="/melbourne/flyer-distribution-box-hill">Box Hill</Link>. Have pamphlets or brochures instead of a single-sheet flyer? See <Link href="/services/pamphlet-delivery">pamphlet delivery</Link>.
              </>
            }
          />
        </div>
      </section>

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

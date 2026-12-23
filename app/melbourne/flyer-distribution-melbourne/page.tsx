import type { Metadata } from "next";
import QuickQuoteForm from "../../components/QuickQuoteForm";
import SuburbFinder from "../../components/SuburbFinder";
import FAQSection from "../../components/FAQSection";
import {
  buildMeta,
  SITE_URL,
  PageHero,
  FactsStrip,
  Section,
  SectionGroup,
  Callout,
  Bullets,
  TextLink,
  JsonLd,
  HowItWorks,
} from "../../components/landing";

const PAGE_PATH = "/melbourne/flyer-distribution-melbourne";

export const metadata: Metadata = buildMeta({
    title: "Melbourne Suburbs We Cover",
    description: "56 key suburbs across Melbourne's south-east and east for exclusive, GPS-tracked letterbox drops, grouped by area. Choose your suburb or request a quote.",
    path: PAGE_PATH,
});

// Suburbs that have their own landing page. Add each new suburb page here so
// it is linked from the coverage list.
const suburbPages: Record<string, string> = {
  Brighton: "/melbourne/flyer-distribution-brighton",
  Kew: "/melbourne/flyer-distribution-kew",
  "Glen Waverley": "/melbourne/flyer-distribution-glen-waverley",
  "St Kilda": "/melbourne/flyer-distribution-st-kilda",
  Hawthorn: "/melbourne/flyer-distribution-hawthorn",
  Camberwell: "/melbourne/flyer-distribution-camberwell",
  Caulfield: "/melbourne/flyer-distribution-caulfield",
  Bentleigh: "/melbourne/flyer-distribution-bentleigh",
  Malvern: "/melbourne/flyer-distribution-malvern",
  "Mount Waverley": "/melbourne/flyer-distribution-mount-waverley",
  Sandringham: "/melbourne/flyer-distribution-sandringham",
  "Box Hill": "/melbourne/flyer-distribution-box-hill",
  "Bentleigh East": "/melbourne/flyer-distribution-bentleigh-east",
  "Brighton East": "/melbourne/flyer-distribution-brighton-east",
  "Hampton": "/melbourne/flyer-distribution-hampton",
  "Glen Iris": "/melbourne/flyer-distribution-glen-iris",
};

// Confirmed Melbourne service areas — source of truth. Do not add suburbs
// that are not on this list.
const coverageGroups: { region: string; suburbs: string[] }[] = [
  {
    region: "Inner Melbourne / Bayside",
    suburbs: [
      "Port Melbourne",
      "South Melbourne",
      "Albert Park",
      "Middle Park",
      "St Kilda",
      "St Kilda East",
      "Elwood",
      "Ripponlea",
      "Balaclava",
      "Brighton",
      "Brighton East",
      "Hampton",
      "Sandringham",
      "Elsternwick",
    ],
  },
  {
    region: "Inner South / Caulfield / Malvern",
    suburbs: [
      "Caulfield",
      "Caulfield North",
      "Caulfield South",
      "South Yarra",
      "Prahran",
      "Armadale",
      "Malvern",
      "Malvern East",
      "Bentleigh",
    ],
  },
  {
    region: "Bayside / South-East",
    suburbs: ["Mentone", "Cheltenham"],
  },
  {
    region: "Monash / South-East",
    suburbs: [
      "Chadstone",
      "Mount Waverley",
      "Glen Waverley",
      "Clayton",
      "Clayton South",
      "Oakleigh",
      "Oakleigh South",
      "Oakleigh East",
      "Noble Park",
      "Mulgrave",
      "Wheelers Hill",
    ],
  },
  {
    region: "Eastern Melbourne",
    suburbs: [
      "Burwood",
      "Burwood East",
      "Box Hill",
      "Box Hill South",
      "Box Hill North",
      "Blackburn",
      "Blackburn South",
      "Blackburn North",
      "Nunawading",
      "Mitcham",
    ],
  },
  {
    region: "Boroondara / Manningham",
    suburbs: [
      "Kew",
      "Hawthorn",
      "Camberwell",
      "Doncaster",
      "Doncaster East",
      "Balwyn",
      "Balwyn North",
      "Surrey Hills",
      "Mont Albert",
      "Mont Albert North",
    ],
  },
];

const whyUseIt: { title: string; body: string }[] = [
  {
    title: "Reach local households directly",
    body: "A flyer in the letterbox lands in front of nearby residents without competing with a crowded digital feed.",
  },
  {
    title: "Target specific suburbs",
    body: "Concentrate your campaign on the exact areas your customers live in, rather than paying to reach the whole city.",
  },
  {
    title: "Promote local, time-sensitive offers",
    body: "New store openings, seasonal promotions, open homes and local services all suit a focused letterbox campaign.",
  },
  {
    title: "See where your flyers went",
    body: "GPS tracking and a post-campaign report show the streets covered, not just an invoice.",
  },
];

const services: { title: string; body: string; href: string }[] = [
  {
    title: "Flyer Distribution",
    body: "Residential flyer and leaflet delivery across your chosen Melbourne suburbs, delivered individually, never bundled with other material.",
    href: "/services/flyer-distribution",
  },
  {
    title: "Letterbox drop",
    body: "Suburb-by-suburb letterbox drops planned around the areas and household types you want to reach.",
    href: "/services/letterbox-distribution",
  },
  {
    title: "Targeted Distribution",
    body: "Define your distribution area by suburb so your flyers land where your customers actually are.",
    href: "/services/targeted-flyer-distribution",
  },
  {
    title: "GPS-Tracked Delivery",
    body: "Every distribution run is tracked via the Strava app, with a route report provided once your campaign is complete.",
    href: "/services/gps-tracked-flyer-distribution",
  },
];

const industries: { title: string; body: string; href: string }[] = [
  {
    title: "Real Estate",
    body: "Just Listed, Open Home, Auction and Sold campaigns delivered to the streets around your listings.",
    href: "/industries/real-estate",
  },
  {
    title: "Healthcare",
    body: "Local-area awareness for new practices, clinics and services opening or growing across Melbourne.",
    href: "/industries/healthcare",
  },
  {
    title: "Home Services",
    body: "Plumbers, electricians, roofers, builders, renovators and cleaners reaching the households they service.",
    href: "/industries/home-services",
  },
  {
    title: "Local Businesses",
    body: "Shops, cafes, clinics and studios putting their offer in the letterboxes around them.",
    href: "/industries/local-businesses",
  },
];

const faqs = [
  {
    question: "How much does a letterbox drop cost in these suburbs?",
    answer:
      "Cost depends on your flyer quantity and the suburbs you want to cover, delivered exclusively and GPS-tracked. See our letterbox drop cost page for a quote.",
  },
  {
    question: "How many flyers do I need for a Melbourne suburb?",
    answer:
      "As a rough guide, one flyer covers one letterbox, so a few thousand flyers covers a decent pocket of a suburb rather than the whole thing. If you tell us the suburb and your goal, we'll help you work out a sensible quantity, so you don't have to guess.",
  },
  {
    question: "Do you cover my suburb in the south-east?",
    answer:
      "Likely, yes. We service the bayside and inner south (St Kilda, Brighton, South Yarra, Caulfield, Malvern), the Monash and eastern suburbs (Glen Waverley, Box Hill, Blackburn), Boroondara and Manningham (Balwyn, Doncaster) and more. The full confirmed list is in the coverage section above.",
  },
  {
    question: "Do you deliver to letterboxes marked 'No Junk Mail'?",
    answer:
      "No. We skip every letterbox displaying a 'No Junk Mail' or 'No Advertising Material' sign. It keeps your brand in good standing and means your flyers only reach households happy to receive them.",
  },
  {
    question: "How do I know my flyers were actually delivered?",
    answer:
      "Every distribution run is GPS-tracked in real time using the Strava app. After the campaign you receive a report showing the streets covered and a map of the route, so you can see where your flyers went rather than taking it on trust.",
  },
  {
    question: "How long does a suburb drop take?",
    answer:
      "We offer a 48-hour turnaround for urgent campaigns. For standard campaigns we usually begin distribution within 3 to 5 business days of receiving your flyers, then complete the run to the schedule we agree.",
  },
];

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Melbourne suburbs we cover",
  serviceType: "Letterbox distribution",
  description:
    "Exclusive, GPS-tracked letterbox drops across 56 suburbs in Melbourne's south-east and east, grouped by area.",
  url: `${SITE_URL}${PAGE_PATH}`,
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: { "@type": "City", name: "Melbourne", containedInPlace: { "@type": "State", name: "Victoria" } },
};

export default function FlyerDistributionMelbourne() {
  return (
    <>
      <JsonLd data={serviceLd} />

      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "Melbourne suburbs we cover" }]}
        h1="Melbourne suburbs we cover"
        lead="See the 56 key suburbs we cover for exclusive, GPS-tracked letterbox drops across Melbourne's south-east and east. Pick a suburb to start, or request a quote for a wider run."
        image={{ src: "/images/redesign/walker-ebike.jpg", alt: "A South East Flyers e-bike rider delivering flyers on a Melbourne street" }}
      />

      <FactsStrip
        stats={[
          { value: "56", label: "suburbs across our service area" },
          { value: "GPS map", label: "proof of delivery, every run" },
          { value: "Never", label: "bundled with other advertisers" },
          { value: "Quick", label: "turnaround on your quote" },
        ]}
      />

      <SectionGroup photo={{ src: "/images/redesign/walker-foot.jpg", alt: "A walker delivering flyers on a residential street" }}>
        <Section title="Suburbs we cover across Melbourne" first>
          <p>
            South East Flyers covers 56 key suburbs across Melbourne&rsquo;s south-east and east with exclusive, GPS-tracked
            letterbox drops. Give us your printed flyers and we deliver them letterbox by letterbox, from the bayside
            around St Kilda and Brighton to the Monash and eastern suburbs like Glen Waverley, Box Hill and Doncaster.
          </p>
          <p>
            Every flyer goes in on its own, never bundled. We skip every letterbox marked &lsquo;No Junk Mail&rsquo;.
            Each run is tracked in Strava, so you get a clear report once the campaign is done, from a small test run up
            to a wider push across the suburbs we cover.
          </p>
          <p>
            Looking for a suburb-by-suburb drop, not a generic city-wide run? We plan the suburbs, walk the streets, and
            send you a GPS map of the letterboxes covered. You supply the flyers; we do not print.
          </p>
        </Section>
      </SectionGroup>

      <section aria-label="Suburb map" className="section-pad bg-teal-deep text-white px-[clamp(20px,4vw,48px)]">
        <div className="max-w-[1248px] mx-auto">
          <SuburbFinder titleId="map" />
        </div>
      </section>

      <SectionGroup lead={false}>
        <Section title="GPS-tracked drops across the suburbs we cover" first>
          <p>
            A suburb drop works best when you can see where the run went. Every South East Flyers drop is exclusive,
            never bundled with other advertisers, and recorded so you get a street-by-street report. If you only need a
            few Bayside or eastern suburbs, we will target those streets rather than the whole city.
          </p>
        </Section>

        <Section title="Why Melbourne businesses book a suburb-by-suburb drop">
          <Bullets
            items={whyUseIt.map((item) => (
              <>
                <strong className="font-heading font-semibold text-ink">{item.title}.</strong> {item.body}
              </>
            ))}
          />
        </Section>

        <Section title="Our services in these suburbs">
          <Bullets
            items={services.map((s) => (
              <>
                <TextLink href={s.href}>{s.title}</TextLink>: {s.body}
              </>
            ))}
          />
        </Section>

        <Section title="Melbourne suburbs we cover">
          <p>
            Our confirmed Melbourne service areas, grouped by region. If your suburb isn&rsquo;t listed, get in touch,
            we may still be able to help or point you in the right direction. For the 56 key suburbs grouped by
            council, see{" "}
            <TextLink href="/melbourne/flyer-distribution-south-east-melbourne">
              flyer distribution across south-east Melbourne
            </TextLink>
            .
          </p>
          <div className="mt-2 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {coverageGroups.map((group) => (
              <div key={group.region} className="pt-5 border-t border-[rgba(16,48,47,0.16)]">
                <h3 className="m-0 mb-4 font-display text-[26px] leading-[1.15]">{group.region}</h3>
                <ul className="m-0 p-0 list-none grid grid-cols-2 sm:grid-cols-3 gap-x-5 gap-y-1.5 text-[15px]">
                  {group.suburbs.map((suburb) => (
                    <li key={suburb}>
                      {suburbPages[suburb] ? (
                        <TextLink href={suburbPages[suburb]}>{suburb}</TextLink>
                      ) : (
                        suburb
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Who books drops in these suburbs">
          <Bullets
            items={industries.map((i) => (
              <>
                <TextLink href={i.href}>{i.title}</TextLink>: {i.body}
              </>
            ))}
          />
        </Section>
      </SectionGroup>

      <div className="max-w-[1344px] mx-auto px-[clamp(20px,4vw,48px)] pt-10 pb-[clamp(76px,8.4vw,124px)]">
        <Callout title="Plan a drop in the suburbs we cover">
          <p className="m-0">
            Every drop is exclusive, with no other advertisers&rsquo; flyers in the run. Get a price on the{" "}
            <TextLink href="/letterbox-drop-cost">letterbox drop cost</TextLink> page, see our{" "}
            <TextLink href="/services/pamphlet-delivery">pamphlet delivery</TextLink> page, browse the{" "}
            <TextLink href="/melbourne/flyer-distribution-south-east-melbourne">south-east Melbourne</TextLink> suburbs,
            or see the <TextLink href="/industries">industries we work with</TextLink>. New to us? Start with our{" "}
            <TextLink href="/">flyer distribution across Melbourne</TextLink>, or see how{" "}
            <TextLink href="/services/letterbox-distribution">letterbox drops</TextLink> work.
          </p>
        </Callout>
      </div>

      <HowItWorks />

      <QuickQuoteForm
        heading="Planning a drop in your suburb?"
        lead="Tell us the suburbs you want to reach and how many flyers you have. We'll put together a free, no-obligation quote."
      />

      <FAQSection
        items={faqs}
        title="Melbourne suburbs FAQs"
        subtitle="Common questions about letterbox drops in the suburbs we cover."
      />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import QuickQuoteForm from "../../components/QuickQuoteForm";
import FAQSection from "../../components/FAQSection";
import Reveal from "../../components/Reveal";
import {
  buildMeta,
  SITE_URL,
  PageHero,
  Section,
  SectionGroup,
  Callout,
  TextLink,
  JsonLd,
  HowItWorks,
} from "../../components/landing";

const PAGE_PATH = "/services/flyer-distribution";

export const metadata: Metadata = buildMeta({
    title: "Flyer Distribution & Delivery",
    description: "Flyer distribution and flyer delivery across Melbourne's south-east and east, including leaflet distribution. Exclusive, GPS-tracked, never bundled. Free quote.",
    path: PAGE_PATH,
});

const features: { title: string; body: string; icon: React.ReactNode }[] = [
  {
    title: "Residential delivery",
    body: "Your flyers go directly into household letterboxes across the suburbs you choose, the places your local customers actually live.",
    icon: <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  },
  {
    title: "Delivered individually",
    body: "We never bundle your flyer with other advertising. Each one is delivered on its own so it gets maximum attention.",
    icon: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></>,
  },
  {
    title: "No Junk Mail compliant",
    body: "We respect every “No Junk Mail” and “No Advertising Material” sign, protecting your brand's reputation.",
    icon: <><path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z" /><path d="m9 12 2 2 4-4" /></>,
  },
  {
    title: "GPS tracking and reporting",
    body: "Every distribution run is tracked in real time via Strava, with a route report provided once your campaign is complete.",
    icon: <><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  },
];

const faqs = [
  {
    question: "What's the difference between flyer distribution and letterbox distribution?",
    answer:
      "In practice they're the same: delivering printed material into residential letterboxes. We handle both, and most campaigns use the terms interchangeably.",
  },
  {
    question: "Do you print the flyers?",
    answer:
      "No. We're a distribution specialist, not a printer. You supply the printed flyers, leaflets or brochures and we get them into the right letterboxes across Melbourne's south-east and eastern suburbs.",
  },
  {
    question: "How much does flyer distribution cost?",
    answer:
      "It depends on your quantity, the suburbs you're targeting and how spread out the delivery is, so we quote each campaign individually. Send us your target area and how many flyers you have and we'll come back with a clear price.",
  },
  {
    question: "Are my flyers delivered individually or bundled with other ads?",
    answer:
      "Individually. Your flyer is delivered on its own into each letterbox, never stuffed in with other advertising, so it gets noticed.",
  },
  {
    question: "How is the delivery tracked?",
    answer:
      "Distributors record their routes in real time via the Strava app. Once the campaign is finished you get a report showing the streets covered and a map of the route.",
  },
];

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Flyer Distribution",
  serviceType: "Flyer Distribution",
  description:
    "Professional residential flyer and leaflet distribution across Melbourne's south-east and eastern suburbs. GPS-tracked, no junk mail compliant, delivered individually with campaign reporting.",
  url: `${SITE_URL}${PAGE_PATH}`,
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: [{ "@type": "City", name: "Melbourne", addressCountry: "AU" }],
};

export default function FlyerDistribution() {
  return (
    <>
      <JsonLd data={serviceLd} />

      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "Flyer distribution" }]}
        h1="Flyer distribution and flyer delivery in Melbourne"
        lead="Get your flyers into letterboxes across Melbourne's south-east with GPS-tracked flyer distribution, planned and reported end to end."
        tagline="You provide the flyers. We handle the distribution."
        image={{ src: "/images/redesign/letterbox-hand.jpg", alt: "A hand posting a flyer into a steel letterbox" }}
      />

      <SectionGroup photo={{ src: "/images/redesign/hero-street.jpg", alt: "A walker checking flyers beside a brick letterbox on a leafy street" }}>
        <Section title="What is flyer distribution?" first>
          <p className="text-lg text-ink">
            Flyer distribution is the physical delivery of your printed marketing material, whether flyers, leaflets,
            pamphlets or brochures, straight into residential letterboxes.
          </p>
          <p>
            It puts your offer in front of local households in the specific suburbs you choose, without competing for
            attention in a crowded digital feed. Leaflet distribution and pamphlet drops run the same way.
          </p>
          <p>
            South East Flyers handles the distribution end to end. You supply the flyers; we plan the routes, deliver
            them across your target area, track each run and report back on where they went. We scale from a small test
            run to metro-wide pushes across Melbourne&rsquo;s south-east and east. See the{" "}
            <TextLink href="/melbourne/flyer-distribution-melbourne">suburbs we cover</TextLink>.
          </p>
          <p>
            This is also the page for leaflet distribution and for flyer delivery if you already have the print ready.
          </p>
          <p>
            For <TextLink href="/">flyer distribution Melbourne</TextLink>,{" "}
            <TextLink href="/">Melbourne flyer distribution</TextLink>,{" "}
            <TextLink href="/">flyer delivery Melbourne</TextLink> and{" "}
            <TextLink href="/">leaflet distribution Melbourne</TextLink>, start on the homepage.
          </p>
        </Section>
      </SectionGroup>

      <HowItWorks
        title="How flyer distribution works"
        steps={[
          { title: "You provide the flyers", body: "You supply your printed flyers, leaflets, pamphlets or brochures. We're a distribution specialist: we don't print, we deliver." },
          { title: "We plan the campaign", body: "We agree on your target suburbs, confirm quantities and map the walking and e-bike routes that cover them." },
          { title: "Our team distributes", body: "On-foot walkers and e-bike distributors deliver door to door, one flyer per letterbox, skipping every “No Junk Mail” sign." },
          { title: "You get tracking and a report", body: "Runs are tracked via the Strava app and you receive a report with the route map and the streets covered." },
        ]}
      />

      <section aria-labelledby="get-title" className="on-dark grid bg-teal-deep text-white lg:grid-cols-2">
        <Reveal className="relative min-h-[380px] overflow-hidden lg:order-2 lg:min-h-[760px]">
          <Image
            src="/images/redesign/walker-ebike.jpg"
            alt="An e-bike distributor stopping at a letterbox on a residential street"
            width={700}
            height={460}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </Reveal>
        <Reveal delay={100} className="flex flex-col justify-center gap-[clamp(32px,3.6vw,52px)] px-[clamp(20px,4vw,48px)] py-[clamp(56px,7vw,104px)] lg:pl-[max(48px,calc((100vw-1248px)/2))] lg:pr-[clamp(48px,6vw,96px)]">
          <h2 id="get-title" className="m-0 font-display text-[clamp(36px,5vw,72px)] leading-[1.02]">
            What you get
          </h2>
          <div className="m-0 flex flex-col gap-7">
            {features.map((f) => (
              <div key={f.title} className="flex gap-[18px] border-t border-white/25 pt-6">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="shrink-0 mt-0.5 text-cta-on-dark" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {f.icon}
                </svg>
                <dl className="m-0">
                  <dt className="mb-1.5 text-[21px] font-semibold">{f.title}</dt>
                  <dd className="m-0 text-[17px] leading-relaxed text-body">{f.body}</dd>
                </dl>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <div className="max-w-[1344px] mx-auto px-[clamp(20px,4vw,48px)] section-pad">
        <Callout title="Starting a flyer run">
          <p className="m-0">
            Every drop is exclusive, with no other advertisers&rsquo; flyers in the run. You provide the printed flyers
            and your target suburbs; we plan the routes and report back. Not sure how far your quantity stretches?
            We&rsquo;ll map a practical area.
          </p>
          <p className="m-0">
            See <TextLink href="/services/letterbox-distribution">letterbox drops Melbourne</TextLink> and{" "}
            <TextLink href="/services/pamphlet-delivery">pamphlet delivery</TextLink>, get a price on the{" "}
            <TextLink href="/letterbox-drop-cost">letterbox drop cost</TextLink> page, or browse the{" "}
            <TextLink href="/melbourne/flyer-distribution-melbourne">Melbourne service area</TextLink>.
          </p>
        </Callout>
      </div>

      <QuickQuoteForm
        heading="Ready to distribute your flyers?"
        lead="Tell us your target suburbs and flyer quantity for a free, no-obligation quote."
      />

      <SectionGroup lead={false}>
        <Section title="Flyer delivery and leaflet distribution" first>
          <p>
            Flyer delivery, flyer distribution and leaflet distribution are the same operational service here: you
            supply the printed material, we deliver it to the letterboxes you choose in Melbourne&rsquo;s south-east and
            east, and we send a GPS report of the run. We do not print the flyers.
          </p>
        </Section>
      </SectionGroup>

      <FAQSection
        items={faqs}
        title="Flyer distribution FAQs"
        subtitle="Common questions about our flyer distribution service."
      />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import QuickQuoteForm from "../../components/QuickQuoteForm";
import FAQSection from "../../components/FAQSection";
import Reveal from "../../components/Reveal";
import {
  buildMeta,
  SITE_URL,
  PageHero,
  FactsStrip,
  LogoWall,
  ALL_CLIENT_LOGOS,
  Section,
  SectionGroup,
  Callout,
  Bullets,
  TextLink,
  JsonLd,
  HowItWorks,
} from "../../components/landing";

const PAGE_PATH = "/industries/real-estate";

export const metadata: Metadata = buildMeta({
    title: "Real Estate Letterbox Drops Melbourne | South East Flyers",
    description: "Real estate letterbox drops for Just Listed, Open Home, Auction and Sold campaigns. Exclusive, GPS-tracked proof for vendors, from 1,000 flyers.",
    path: PAGE_PATH,
    absoluteTitle: true,
});

const useCases: { title: string; body: string }[] = [
  { title: "Just Listed", body: "Tell the surrounding streets a property is on the market, and invite neighbours thinking of selling to call." },
  { title: "Open Homes", body: "Deliver to the streets around the property in the days before the inspection to lift local attendance." },
  { title: "Auctions", body: "Build awareness in the immediate area before auction day, reaching neighbours and local buyers." },
  { title: "Just Sold", body: "Show the street the result you achieved; it is the strongest appraisal prompt an agent has." },
  { title: "Appraisals and farming", body: "Deliver to the same streets every few weeks so yours is the name owners know when they decide to sell." },
  { title: "Agency branding", body: "Keep your agency visible across your core suburbs between campaigns." },
];

const faqs = [
  {
    question: "How many flyers does a Just Listed drop need?",
    answer:
      "Most agents cover the few streets immediately around the property. 1,000 flyers covers those streets with room to extend into your wider farm area.",
  },
  {
    question: "Which agencies do you deliver for?",
    answer:
      "We distribute for agencies including Ray White, McGrath and Belle Property, running Just Listed, Open Home, Auction and Sold campaigns across their local areas.",
  },
  {
    question: "Can I show my vendor proof the flyers were delivered?",
    answer:
      "Yes. Every run is GPS-tracked in Strava, and you get a map of the streets covered and the dates. You can forward it straight to the vendor.",
  },
  {
    question: "How quickly can a Just Listed campaign start?",
    answer:
      "Urgent campaigns can start within 48 hours of your flyers arriving, which suits the tight timeline before a first open home. Standard campaigns start within 3 to 5 business days.",
  },
  {
    question: "Can you focus on houses and skip apartment blocks?",
    answer:
      "Yes. Tell us and we'll plan the route around houses and townhouses, which suits a farming campaign. The GPS report shows what was covered.",
  },
];

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Real estate letterbox drops",
  serviceType: "Real estate flyer distribution",
  audience: { "@type": "BusinessAudience", name: "Real estate agents and agencies" },
  url: `${SITE_URL}${PAGE_PATH}`,
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: { "@type": "City", name: "Melbourne", containedInPlace: { "@type": "State", name: "Victoria" } },
};

export default function RealEstate() {
  return (
    <>
      <JsonLd data={serviceLd} />

      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Industries", href: "/industries" },
          { name: "Real Estate" },
        ]}
        h1="Real Estate Letterbox Drops for Melbourne Agents"
        lead="Get your real estate flyers into letterboxes around every listing with GPS-tracked flyer distribution."
        image={{ src: "/images/redesign/ind-realestate-crop.jpg", alt: "A real estate agent outside a home" }}
      />

      <FactsStrip
        stats={[
          { value: "Exclusive", label: "never bundled with other ads" },
          { value: "56", label: "suburbs covered" },
          { value: "48 hrs", label: "to start for new listings" },
          { value: "GPS map", label: "to forward to your vendor" },
        ]}
      />

      <LogoWall
        heading="Trusted by agencies including"
        logos={ALL_CLIENT_LOGOS.slice(0, 5)}
      />

      <SectionGroup photo={{ src: "/images/redesign/hero-street.jpg", alt: "A walker checking flyers beside a brick letterbox on a leafy street" }}>
        <Section title="Why agents use real estate letterbox drops" first>
          <p>
            The people most likely to sell next are the neighbours of the house you just listed. A real estate letterbox
            drop in those streets reaches them with your name on it. Every drop is exclusive, so your flyer arrives on its
            own, never in a bundle with other agents&rsquo; material.
          </p>
          <p>
            It also shows vendors the marketing is happening. A GPS map of every street covered beats an impression count
            in a vendor report. Real estate flyer distribution puts your sold result in front of
            the next vendor.
          </p>
        </Section>

        <Section title="Letterbox drop real estate campaigns we run">
          <p>
            A letterbox drop for real estate is usually built around one listing or one office area: Just Listed, Open
            Home, Auction or Sold. We deliver those flyers on their own, never bundled with other advertisers, and we send
            a GPS map you can show a vendor. Clients already named on this site include Ray White, McGrath and Belle
            Property. Tell us the streets around the listing and we will quote from 1,000 flyers.
          </p>
        </Section>
      </SectionGroup>

      <div className="on-dark section-pad bg-teal-deep px-[clamp(20px,4vw,48px)] text-white">
        <Reveal as="section" className="mx-auto flex max-w-[1248px] flex-col gap-[clamp(36px,4vw,60px)]">
          <h2 className="m-0 max-w-[900px] font-display text-[clamp(36px,5vw,72px)] leading-[1.02]">
            Campaigns we deliver for agents
          </h2>
          <dl className="m-0 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {useCases.map((uc) => (
              <div key={uc.title} className="flex flex-col gap-2.5 border-t border-white/30 pt-6">
                <dt className="font-display text-[24px] leading-[1.2]">{uc.title}</dt>
                <dd className="m-0 text-[17px] leading-relaxed text-body">{uc.body}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <section aria-labelledby="four-drops" className="max-w-[1344px] mx-auto px-[clamp(20px,4vw,48px)] section-pad flex flex-col gap-[clamp(36px,4vw,60px)]">
        <div className="flex flex-wrap gap-4 gap-x-[88px] items-end">
          <h2 id="four-drops" className="flex-[1.4_1_420px] m-0 font-display text-[clamp(36px,5vw,72px)] leading-[1.02]">
            One listing, four drops
          </h2>
          <p className="flex-[1_1_320px] m-0 text-[17px] leading-[1.75] text-body">
            A typical campaign uses the same streets four times, each with a different message.
          </p>
        </div>
        <ol className="list-none m-0 p-0 flex flex-wrap gap-8 gap-x-7">
          {[
            { phase: "Listing week", title: "Just Listed", body: "Photo, key features and open home times to the surrounding streets.", last: false },
            { phase: "Before the first open", title: "Invitation", body: "A reminder drop two or three days out, timed with our 48-hour start.", last: false },
            { phase: "Auction week", title: "Auction notice", body: "Date, time and a line inviting neighbours to come along.", last: false },
            { phase: "After the result", title: "Just Sold", body: "The result and an appraisal offer, while the street is still talking about it.", last: true },
          ].map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 80} className="flex-[1_1_230px] flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className={`w-3 h-3 rounded-full shrink-0 ${step.last ? "bg-navy" : "bg-cta"}`} />
                <span aria-hidden="true" className={`flex-1 h-px ${step.last ? "bg-transparent" : "bg-[rgba(16,48,47,0.18)]"}`} />
              </div>
              <p className="m-0 text-[16px] font-semibold text-navy">{step.phase}</p>
              <h3 className="m-0 font-display text-[28px] leading-[1.1]">{step.title}</h3>
              <p className="m-0 text-[17px] leading-[1.55] text-body">{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section aria-labelledby="just-sold" className="grid items-stretch bg-cream lg:grid-cols-2">
        <Reveal className="relative min-h-[360px] overflow-hidden lg:min-h-[620px]">
          <Image
            src="/images/redesign/letterbox-close.jpg"
            alt="A For Sale flyer being posted into a letterbox"
            width={1100}
            height={729}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </Reveal>
        <Reveal delay={100} className="flex flex-col justify-center gap-7 px-[clamp(20px,4vw,48px)] py-[clamp(56px,7vw,104px)] lg:pl-[clamp(48px,6vw,96px)] lg:pr-[max(48px,calc((100vw-1248px)/2))]">
          <h2 id="just-sold" className="m-0 font-display text-[clamp(34px,4.4vw,62px)] leading-[1.03]">
            Just Sold and appraisal flyers
          </h2>
          <p className="m-0 text-[17px] leading-[1.75] text-body">
            Just sold flyers are often the most useful drop for an agent&rsquo;s pipeline. They prove you can sell in
            that street, and they arrive just as neighbours are recalculating what their home might be worth.
          </p>
          <Bullets
            items={[
              <>Lead with the result and the street, not your headshot.</>,
              <>Offer a free appraisal with a direct mobile number.</>,
              <>Repeat appraisal flyers to your farm area every four to six weeks so your name stays familiar.</>,
            ]}
          />
        </Reveal>
      </section>

      <div className="max-w-[1344px] mx-auto px-[clamp(20px,4vw,48px)] section-pad">
        <Callout title="Real estate drops across Melbourne">
          <p className="m-0">
            Every drop is exclusive, with no other advertisers&rsquo; flyers in the run. We work agents&rsquo; patches
            in <TextLink href="/melbourne/flyer-distribution-brighton">Brighton</TextLink>,{" "}
            <TextLink href="/melbourne/flyer-distribution-kew">Kew</TextLink> and{" "}
            <TextLink href="/melbourne/flyer-distribution-glen-waverley">Glen Waverley</TextLink>. Get a price on the{" "}
            <TextLink href="/letterbox-drop-cost">letterbox drop cost</TextLink> page, or see the full{" "}
            <TextLink href="/melbourne/flyer-distribution-melbourne">Melbourne service area</TextLink>.
          </p>
        </Callout>
      </div>

      <HowItWorks />

      <QuickQuoteForm
        heading="Plan your next listing campaign"
        lead="Tell us the property address, the streets you want covered and your open home date. We'll quote with a quick turnaround."
        suburbHint="e.g. 14 Example St, Brighton and surrounding streets"
      />

      <FAQSection items={faqs} title="Real estate letterbox drop FAQs" />
    </>
  );
}

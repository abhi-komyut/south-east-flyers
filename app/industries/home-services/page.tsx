import type { Metadata } from "next";
import QuickQuoteForm from "../../components/QuickQuoteForm";
import FAQSection from "../../components/FAQSection";
import {
  buildMeta,
  SITE_URL,
  PageHero,
  FactsStrip,
  Section,
  SectionGroup,
  Bullets,
  Callout,
  TextLink,
  JsonLd,
  HowItWorks,
} from "../../components/landing";

const PAGE_PATH = "/industries/home-services";

export const metadata: Metadata = buildMeta({
    title: "Home Services Marketing Melbourne | South East Flyers",
    description: "Home services marketing for plumbers, electricians, roofers and cleaners in Melbourne. Exclusive, GPS-tracked letterbox drops, from 1,000 flyers.",
    path: PAGE_PATH,
    absoluteTitle: true,
});

const seasons: { months: string; demand: string }[] = [
  { months: "March to May", demand: "Heater servicing, gutter cleaning before winter rain, roof inspections, blocked drains from autumn leaves" },
  { months: "June to August", demand: "Hot water system repairs, heating, leak and roof repairs after storms, indoor renovations" },
  { months: "September to November", demand: "Air conditioning servicing, spring cleaning, decks and pergolas, landscaping, solar and electrical upgrades" },
  { months: "December to February", demand: "Air conditioning repairs, pool and outdoor work, end-of-lease and pre-Christmas cleans" },
];

const faqs = [
  {
    question: "How many flyers should a tradie drop?",
    answer:
      "Start with the streets closest to your base. 1,000 flyers covers a pocket, then expand into the suburbs that respond.",
  },
  {
    question: "When is the best time to drop home services flyers?",
    answer:
      "Two to four weeks before demand peaks. Heating and roofing flyers suit autumn; air conditioning and landscaping suit spring.",
  },
  {
    question: "Can you deliver around a job I'm working on?",
    answer:
      "Yes. Neighbour drops around an active job site work well for builders, renovators and roofers. Give us the address and a radius, and we will quote for those streets while the work is still visible.",
  },
  {
    question: "Is my flyer delivered with other tradies' flyers?",
    answer:
      "No. Every drop is exclusive, so your flyer is the only one the walker delivers on that route. It is never bundled with catalogues or competing trades.",
  },
  {
    question: "Do you print trade flyers?",
    answer:
      "No. We distribute; we don't print. Use any print shop and send the flyers to us, or ask your printer to deliver them directly.",
  },
];

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Flyer distribution for home services",
  serviceType: "Flyer distribution",
  audience: { "@type": "BusinessAudience", name: "Trades and home service businesses" },
  url: `${SITE_URL}${PAGE_PATH}`,
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: { "@type": "City", name: "Melbourne", containedInPlace: { "@type": "State", name: "Victoria" } },
};

export default function HomeServices() {
  return (
    <>
      <JsonLd data={serviceLd} />

      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Industries", href: "/industries" },
          { name: "Home Services" },
        ]}
        h1="Letterbox marketing for home service businesses"
        lead="Get your trade flyers into letterboxes across your service area with GPS-tracked flyer distribution."
        image={{ src: "/images/redesign/ind-trades.jpg", alt: "A roofer in hi-vis working on a tiled Melbourne roof" }}
      />

      <FactsStrip
        stats={[
          { value: "Exclusive", label: "never bundled with other ads" },
          { value: "56", label: "suburbs covered" },
          { value: "1,000", label: "flyers, your first test run" },
          { value: "GPS map", label: "proof of delivery, every run" },
        ]}
      />

      <SectionGroup photo={{ src: "/images/redesign/walker-foot.jpg", alt: "A walker delivering flyers on a residential street" }}>
        <Section title="Why trades still use letterbox drops" first>
          <p>
            When a hot water system fails or a roof starts leaking, most households call the business they already know
            about. A flyer on the fridge, or one that arrived last week, is often that business. Letterbox drops put your
            name in the homes you can actually service, not people forty minutes away who will never book.
          </p>
          <p>
            Exclusive delivery matters more for trades than most businesses. A plumber&rsquo;s flyer tucked inside a
            supermarket catalogue is easy to miss; one that arrives on its own gets looked at.
          </p>
        </Section>

        <Section title="Trades and home services we deliver for">
          <Bullets
            items={[
              <><TextLink href="/industries/plumbers">Plumbers</TextLink>: blocked drains, hot water, gas fitting and emergency call-outs</>,
              <><TextLink href="/industries/electricians">Electricians</TextLink>: safety switches, switchboards, lighting, solar and EV chargers</>,
              <><TextLink href="/industries/roofing">Roofers</TextLink>: inspections, restorations, gutters and storm repairs</>,
              <><TextLink href="/industries/builders">Builders</TextLink>: knockdown rebuilds, extensions and neighbour notices around a site</>,
              <><TextLink href="/industries/renovation">Renovators</TextLink>: kitchens, bathrooms and whole-home renovations</>,
              <>Carpenters: decks, pergolas, built-ins and repairs</>,
              <><TextLink href="/industries/cleaning">Cleaners</TextLink>: regular home cleans, bathroom deep cleans and end-of-lease cleans</>,
              <>Handymen, painters, pest control and landscapers</>,
            ]}
          />
        </Section>

        <Section title="Timing your drops through the year">
          <p>
            Home services marketing in Melbourne works to the weather: demand rises season by season, so dropping two to
            four weeks before the busy period puts your flyer in the house before the problem does.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border border-line rounded-card overflow-hidden">
              <thead className="bg-cream text-sm text-muted">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Drop in</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Work households start looking for</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {seasons.map((s) => (
                  <tr key={s.months}>
                    <td className="px-4 py-3 font-semibold text-ink whitespace-nowrap">{s.months}</td>
                    <td className="px-4 py-3 text-sm">{s.demand}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section title="Choosing the right streets for your trade">
          <p>
            The best streets depend on the work. Older brick and weatherboard homes need more plumbing, roofing and
            electrical upgrades, which is also where handyman flyers tend to do best. Streets with big gardens suit
            landscaping flyers, decking and pest control. Areas with lots of townhouses and units suit cleaners, and
            suburbs with ageing homes on large blocks are where builders find knockdown rebuilds and painter flyers
            get the most calls.
          </p>
          <p>
            Tell us your trade and the jobs you want more of, and we will suggest which streets in your service area to
            start with.
          </p>
        </Section>

        <Section title="Neighbour drops around your jobs">
          <p>
            Every job you do is an advertisement to the street around it. Neighbours see the ute, the scaffolding or the
            new roof. A 1,000-flyer drop in the surrounding streets, mentioning the job nearby, turns that attention
            into enquiries.
          </p>
          <p>
            Builders and renovators also use neighbour drops to let residents know about work hours and contact details
            before a project starts, which helps keep the street on side. It is a small, low-cost piece of home services
            marketing.
          </p>
        </Section>
      </SectionGroup>

      <div className="max-w-[1344px] mx-auto px-[clamp(20px,4vw,48px)] pt-10 pb-[clamp(76px,8.4vw,124px)]">
        <Callout title="Trades across Melbourne">
          <p className="m-0">
            Every drop is exclusive, with no other advertisers&rsquo; flyers in the run. Trades do well in the house
            streets of <TextLink href="/melbourne/flyer-distribution-glen-waverley">Glen Waverley</TextLink>,{" "}
            <TextLink href="/melbourne/flyer-distribution-bentleigh-east">Bentleigh East</TextLink> and{" "}
            <TextLink href="/melbourne/flyer-distribution-malvern">Malvern</TextLink>. Get a price on the{" "}
            <TextLink href="/letterbox-drop-cost">letterbox drop cost</TextLink> page, or see the full{" "}
            <TextLink href="/melbourne/flyer-distribution-melbourne">Melbourne service area</TextLink>.
          </p>
        </Callout>
      </div>

      <HowItWorks />

      <QuickQuoteForm
        heading="Get your trade into local letterboxes"
        lead="Tell us your trade, your base and the suburbs you service. We'll quote with a quick turnaround."
      />

      <FAQSection items={faqs} title="Home services letterbox drop FAQs" />
    </>
  );
}

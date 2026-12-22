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
  Section,
  SectionGroup,
  Callout,
  Bullets,
  TextLink,
  JsonLd,
  HowItWorks,
} from "../../components/landing";

const PAGE_PATH = "/melbourne/flyer-distribution-camberwell";

// About 9,000 homes (household count used only for the full-coverage cost estimate).

export const metadata: Metadata = buildMeta({
    title: "Flyer Distribution Camberwell VIC 3124 | South East Flyers",
    description: "Flyer distribution in Camberwell 3124, from Camberwell Junction to the surrounding streets. Exclusive, GPS-tracked, never bundled, from 1,000 flyers.",
    path: PAGE_PATH,
    absoluteTitle: true,
});

const faqs = [
  {
    question: "How many letterboxes are there in Camberwell?",
    answer:
      "About 9,000. Most homes are houses with a letterbox on the footpath, so our walkers reach nearly every door.",
  },
  {
    question: "When is the best time for a drop in Camberwell?",
    answer:
      "Agents and renovators do well before the spring selling season, from August to early December. Tutors and family services should drop at the start of each school term.",
  },
  {
    question: "Is Camberwell good for appraisal flyers?",
    answer:
      "Yes. Many owners have been here for years, so an appraisal flyer after a nearby sale gets their attention.",
  },
  {
    question: "Can I target just the streets around Camberwell Junction?",
    answer:
      "Yes. Send us your shop address and we'll quote for the streets around it, not the whole suburb.",
  },
  {
    question: "Do you also deliver in Surrey Hills and Burwood?",
    answer:
      "Yes. Both are in our service area, so one campaign can cover Camberwell and either suburb, with one GPS report.",
  },
];

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Flyer distribution in Camberwell VIC 3124",
  serviceType: "Flyer distribution",
  url: `${SITE_URL}${PAGE_PATH}`,
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: {
    "@type": "Place",
    name: "Camberwell, VIC 3124",
    address: { "@type": "PostalAddress", addressLocality: "Camberwell", addressRegion: "VIC", postalCode: "3124", addressCountry: "AU" },
  },
};

export default function Camberwell() {
  return (
    <>
      <JsonLd data={serviceLd} />

      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Melbourne suburbs", href: "/melbourne/flyer-distribution-melbourne" },
          { name: "Camberwell" },
        ]}
        h1="Flyer Distribution & Letterbox Drops in Camberwell"
        lead="Get your flyers into letterboxes around Camberwell Junction and across 3124 with GPS-tracked flyer distribution."
        map={{ suburb: "Camberwell", alt: "Map of Melbourne's suburbs showing the areas South East Flyers covers" }}
      />

      <FactsStrip
        stats={[
          { value: "9,000", label: "homes in Camberwell 3124, approx." },
          { value: "Exclusive", label: "never bundled with other ads" },
          { value: "GPS map", label: "proof of delivery, every run" },
          { value: "1,000", label: "flyers, your first test run" },
        ]}
      />

      <SectionGroup photo={{ src: "/images/redesign/ebike-lg.jpg", alt: "An e-bike distributor stopping at a letterbox on a residential street" }}>
        <Section title="Flyer distribution around Camberwell Junction" first>
          <p>
            Camberwell Junction, where Burke, Camberwell and Riversdale roads meet, is the suburb&rsquo;s main
            shopping hub, with the station and the Sunday market a short walk away. A targeted letterbox campaign
            across Camberwell can reach up to 9,000 homes. Flyer distribution in Camberwell covers the streets off Burke and Riversdale roads by the Junction.
          </p>
        </Section>

        <Section title="Letterbox drops for Camberwell agents and trades">
          <p>
            Camberwell is a strong area for <TextLink href="/industries/real-estate">real estate agents</TextLink>{" "}
            running appraisal campaigns, and lucrative for <TextLink href="/industries/roofing">roofers</TextLink>{" "}
            working on its established homes. Its homes, mostly older houses, need regular repairs and upkeep,
            so <TextLink href="/industries/plumbers">plumbers</TextLink>,{" "}
            <TextLink href="/industries/electricians">electricians</TextLink> and painters find steady work here too.
          </p>
        </Section>

        <Section title="Start with the streets around the Junction">
          <p>
            Most Camberwell homes have their own letterbox on the footpath, so our walkers reach nearly every door.
            Shops around the Junction can start with 1,000 to 2,500 flyers in the nearby streets, then cover more of
            the suburb.
          </p>
        </Section>

        <Reveal as="figure" className="m-0 flex flex-col gap-3 md:col-span-2">
          <div className="rounded-card overflow-hidden aspect-[21/8]">
            <Image
              src="/images/redesign/walker-street.jpg"
              alt="A walker beside a letterbox on a leafy Camberwell street"
              width={1144}
              height={436}
              className="w-full h-full object-cover object-[50%_45%]"
            />
          </div>
          <figcaption className="text-sm text-muted">A walker on a Camberwell street.</figcaption>
        </Reveal>

        <Section title="Families near Camberwell's schools">
          <p>
            Camberwell Grammar and Camberwell Girls Grammar are just over the border in Canterbury, so plenty of
            families live nearby. Tutors, music teachers and kids&rsquo; activities do well with a drop at the start of
            each term. Shops near the Junction can drop before market Sundays, when the area is busiest.
          </p>
        </Section>

        <Section title="Who uses letterbox drops in Camberwell">
          <Bullets
            items={[
              <><TextLink href="/industries/real-estate">Real estate agents</TextLink> running appraisal and just-sold campaigns</>,
              <><TextLink href="/industries/roofing">Roofers</TextLink>, <TextLink href="/industries/plumbers">plumbers</TextLink>, <TextLink href="/industries/electricians">electricians</TextLink> and other <TextLink href="/industries/home-services">home services</TextLink></>,
              <>Tutors and family services near the schools</>,
              <>Shops and cafes around Camberwell Junction</>,
            ]}
          />
          <p>
            Other businesses: see <TextLink href="/industries/local-businesses">local business flyer distribution</TextLink>.
          </p>
        </Section>
      </SectionGroup>

      <div className="max-w-[1344px] mx-auto px-[clamp(20px,4vw,48px)] pt-10 pb-[clamp(76px,8.4vw,124px)]">
        <Callout title="Camberwell and nearby suburbs">
          <p className="m-0">
            Every drop is exclusive, with no other advertisers&rsquo; flyers in the run. We also cover{" "}
            <TextLink href="/melbourne/flyer-distribution-hawthorn">Hawthorn</TextLink>,{" "}
            <TextLink href="/melbourne/flyer-distribution-kew">Kew</TextLink> and{" "}
            <TextLink href="/melbourne/flyer-distribution-glen-iris">Glen Iris</TextLink>, so campaigns can be spread
            across different suburbs. See the <TextLink href="/letterbox-drop-cost">letterbox drop cost</TextLink> page
            or the rest of our <TextLink href="/melbourne/flyer-distribution-melbourne">Melbourne service area</TextLink>{" "}
            to see how we can help you.
          </p>
        </Callout>
      </div>

      <HowItWorks />

      <QuickQuoteForm
        heading="Get a quote for your Camberwell drop"
        lead="Send us your streets and flyer count, and we'll come back with the letterbox number and a quote, quickly."
        suburbHint="e.g. Camberwell, Hawthorn, Kew"
      />

      <FAQSection items={faqs} title="Camberwell letterbox drop FAQs" />
    </>
  );
}

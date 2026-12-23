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
} from "../../components/landing";

const PAGE_PATH = "/services/targeted-flyer-distribution";

export const metadata: Metadata = buildMeta({
    title: "Targeted Flyer Distribution",
    description: "Targeted flyer distribution in Melbourne's south-east and east. Choose suburbs, postcodes or streets. Exclusive, GPS-tracked, never bundled. Free quote.",
    path: PAGE_PATH,
});

const targeting: { title: string; body: string; icon: React.ReactNode }[] = [
  {
    title: "By suburb",
    body: "Choose the specific suburbs you want to reach. This is the most common way to focus a campaign on the areas your customers live in.",
    icon: <><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  },
  {
    title: "By postcode",
    body: "Cover one or more postcodes when your service area lines up with them, rather than the whole metro.",
    icon: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  },
  {
    title: "By defined area",
    body: "Where practical, we can focus on particular streets or a defined pocket around a location, for example the streets surrounding a store or listing.",
    icon: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></>,
  },
  {
    title: "By campaign objective",
    body: "Tell us what you're trying to achieve: a local launch, a service-area push, a real estate farm, and we'll help shape a sensible area for it.",
    icon: <><path d="M5 3v18" /><path d="M5 4h11l-2 4 2 4H5" /></>,
  },
];

const faqs = [
  {
    question: "What does targeted flyer distribution actually mean?",
    answer:
      "It means you decide where your flyers go rather than spreading them thinly across a whole city. You choose the suburbs, postcodes or defined pockets you want to reach, and we concentrate the campaign there.",
  },
  {
    question: "Can you target specific streets or a radius around a location?",
    answer:
      "Where it's practical, yes, for example the streets immediately surrounding a store, listing or venue. Tell us the location and how far out you want to go and we'll map a sensible area.",
  },
  {
    question: "Do you offer demographic targeting?",
    answer:
      "We're honest about this: our targeting is based on the areas you choose, not household-level demographic data. If you have a type of customer in mind we'll help match the right suburbs to them, but we won't promise precision we can't deliver.",
  },
  {
    question: "Is a targeted campaign still GPS-tracked?",
    answer:
      "Yes. Every run is tracked via the Strava app and you receive a report of the streets covered, so you can confirm the campaign stayed within your chosen area.",
  },
];

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Targeted Flyer Distribution",
  serviceType: "Targeted Flyer Distribution",
  description:
    "Targeted flyer distribution across Melbourne's south-east and eastern suburbs. Define your distribution area by suburb, postcode or defined streets, with GPS tracking and campaign reporting.",
  url: `${SITE_URL}${PAGE_PATH}`,
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: [{ "@type": "City", name: "Melbourne", containedInPlace: { "@type": "State", name: "Victoria" } }],
};

export default function TargetedFlyerDistribution() {
  return (
    <>
      <JsonLd data={serviceLd} />

      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "Targeted flyer distribution" }]}
        h1="Targeted flyer distribution"
        lead="Get your flyers into the exact suburbs and streets that matter with GPS-tracked targeted flyer distribution."
        tagline="You provide the flyers. We handle the distribution."
        image={{ src: "/images/redesign/walker-ebike.jpg", alt: "An e-bike distributor delivering flyers on a residential street" }}
      />

      <SectionGroup photo={{ src: "/images/redesign/hero-street.jpg", alt: "A walker checking flyers beside a brick letterbox on a leafy street" }}>
        <Section title="What is targeted flyer distribution?" first>
          <p className="text-lg text-ink">
            Targeted distribution simply means deciding where your flyers are delivered rather than spreading them
            thinly across a whole city. You tell us the areas you want to reach, and we concentrate the campaign
            there, so your budget goes toward the households most likely to care about your offer.
          </p>
          <p>
            We keep this honest: our targeting is based on the areas you choose, suburbs, postcodes and defined
            residential pockets. If you have a particular type of customer in mind, tell us and we&rsquo;ll help
            match the area to it, but we won&rsquo;t promise household-level demographic precision we can&rsquo;t
            deliver.
          </p>
        </Section>
      </SectionGroup>

      <section aria-labelledby="ways-title" className="on-dark grid bg-teal-deep text-white lg:grid-cols-2">
        <Reveal className="relative min-h-[380px] overflow-hidden lg:order-2 lg:min-h-[760px]">
          <Image
            src="/images/redesign/suburb-map.jpg"
            alt="Map of Melbourne's suburbs showing the areas South East Flyers covers"
            width={700}
            height={460}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </Reveal>
        <Reveal delay={100} className="flex flex-col justify-center gap-[clamp(32px,3.6vw,52px)] px-[clamp(20px,4vw,48px)] py-[clamp(56px,7vw,104px)] lg:pl-[max(48px,calc((100vw-1248px)/2))] lg:pr-[clamp(48px,6vw,96px)]">
          <h2 id="ways-title" className="m-0 font-display text-[clamp(36px,5vw,72px)] leading-[1.02]">
            Ways to define your distribution area
          </h2>
          <dl className="m-0 flex flex-col gap-7">
            {targeting.map((t) => (
              <div key={t.title} className="flex gap-[18px] border-t border-white/25 pt-6">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="shrink-0 mt-0.5 text-cta-on-dark" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {t.icon}
                </svg>
                <div>
                  <dt className="mb-1.5 text-[21px] font-semibold">{t.title}</dt>
                  <dd className="m-0 text-[17px] leading-relaxed text-body">{t.body}</dd>
                </div>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <SectionGroup lead={false}>
        <Section title="Start with the streets that matter">
          <p>
            Most campaigns begin with the 1,000 to 2,500 homes closest to your shop, listing or base, then widen into the
            suburbs that respond. A cafe might cover the streets around its strip; an agent farms the blocks near a
            listing.
          </p>
          <p>
            Name a suburb like <TextLink href="/melbourne/flyer-distribution-brighton">Brighton</TextLink> or a radius
            from your door, and we map the streets most likely to reach your customers. See the full{" "}
            <TextLink href="/melbourne/flyer-distribution-melbourne">Melbourne service area</TextLink> for every suburb.
          </p>
        </Section>
      </SectionGroup>

      <div className="max-w-[1344px] mx-auto px-[clamp(20px,4vw,48px)] pt-10 pb-[clamp(76px,8.4vw,124px)]">
        <Callout title="Targeting across Melbourne">
          <p className="m-0">
            Every drop is exclusive, with no other advertisers&rsquo; flyers in the run, within the exact area you
            choose. It runs through our <TextLink href="/services/flyer-distribution">flyer distribution</TextLink> and{" "}
            <TextLink href="/services/gps-tracked-flyer-distribution">GPS-tracked</TextLink> services. Get a price on the{" "}
            <TextLink href="/letterbox-drop-cost">letterbox drop cost</TextLink> page.
          </p>
        </Callout>
      </div>

      <QuickQuoteForm
        heading="Know the areas you want to reach?"
        lead="Tell us your target suburbs and flyer quantity and we'll put together a free, no-obligation quote."
      />

      <FAQSection
        items={faqs}
        title="Targeted distribution FAQs"
        subtitle="Common questions about targeting your flyer campaign."
      />
    </>
  );
}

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

const PAGE_PATH = "/services/letterbox-distribution";

export const metadata: Metadata = buildMeta({
    title: "Letterbox Drop Melbourne",
    description: "Letterbox drops in Melbourne's south-east and east. Exclusive, GPS-tracked, never bundled. You supply the flyers, we deliver. From $180 per 1,000. Free quote.",
    path: PAGE_PATH,
});

const features: { title: string; body: string; icon: React.ReactNode }[] = [
  {
    title: "Suburb-level targeting",
    body: "Concentrate your drop on the exact suburbs and areas where your customers live, rather than paying to blanket a whole city.",
    icon: <><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  },
  {
    title: "No Junk Mail compliant",
    body: "We skip every letterbox marked “No Junk Mail” or “No Advertising Material” to keep your brand in good standing.",
    icon: <><path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z" /><path d="m9 12 2 2 4-4" /></>,
  },
  {
    title: "No bundling",
    body: "Your flyer is delivered on its own, never mixed in with a stack of other advertising material.",
    icon: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></>,
  },
  {
    title: "Tracked and reported",
    body: "GPS tracking on every run plus a clear campaign report, so you know where your letterbox drop actually went.",
    icon: <><path d="M9 3 3 6v15l6-3 6 3 6-3V3l-6 3-6-3z" /><path d="M9 3v15M15 6v15" /></>,
  },
];

const faqs = [
  {
    question: "How much does a letterbox drop cost?",
    answer:
      "Letterbox distribution is priced per campaign based on your quantity, the suburbs you're targeting and how spread out the delivery is. Tell us your target area and how many flyers you have and we'll send a clear quote.",
  },
  {
    question: "Do letterbox drops actually work?",
    answer:
      "For local marketing, yes: a flyer in the letterbox reaches nearby households directly and doesn't get lost online. It works best with a genuinely local offer targeted to the right suburbs.",
  },
  {
    question: "How many households will 1,000 flyers reach?",
    answer:
      "Roughly one flyer per letterbox, so around 1,000 households, enough to cover a focused pocket of a suburb. If you want to blanket a whole suburb or several, we'll help you work out the right quantity.",
  },
  {
    question: "Do you skip 'No Junk Mail' letterboxes?",
    answer:
      "Yes, always. We don't deliver to any letterbox marked “No Junk Mail” or “No Advertising Material”. It keeps your brand reputable and your flyers with households happy to receive them.",
  },
  {
    question: "When is the best time to do a letterbox drop?",
    answer:
      "It depends on your offer: seasonal promotions, a new opening or a local event all have natural timing. Tell us what you're promoting and we'll help you plan a schedule that lines up with it.",
  },
  {
    question: "Do you do letterbox drops in Melbourne's south-east only?",
    answer:
      "Yes. We cover south-east and eastern Melbourne, described on the site as Port Melbourne to Box Hill, including suburbs such as St Kilda, Brighton, Caulfield, Bentleigh, Glen Waverley, Kew and Camberwell. We do not treat this as a Sydney or national service.",
  },
  {
    question: "What is the difference between a letterbox drop and letterbox distribution?",
    answer:
      "They are the same service on this page. “Letterbox drop” is the phrase most people search. We plan the area, deliver your flyers only (never bundled), and send a GPS report of the run.",
  },
];

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Letterbox Distribution",
  serviceType: "Letterbox Distribution",
  description:
    "Letterbox distribution and letterbox drops across Melbourne's south-east and eastern suburbs. Suburb-level targeting, no junk mail compliant, GPS-tracked with campaign reporting.",
  url: `${SITE_URL}${PAGE_PATH}`,
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: [{ "@type": "City", name: "Melbourne", addressCountry: "AU" }],
};

export default function LetterboxDistribution() {
  return (
    <>
      <JsonLd data={serviceLd} />

      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "Letterbox distribution" }]}
        h1="Letterbox drops in Melbourne's south-east and east"
        lead="A letterbox drop puts your flyer in residential letterboxes on its own, not in a shared bundle with other advertisers. South East Flyers plans letterbox drops across Melbourne's south-east and east, tracks every run by GPS, and sends you a map of the streets covered. You supply the printed flyers; we do not print. Letterbox distribution, including letterbox flyer distribution, starts at $180 per 1,000 flyers. This is the page for letterbox drops Melbourne, letterbox drop Melbourne and letterbox distribution Melbourne: exclusive, GPS-tracked drops you plan by suburb."
        image={{ src: "/images/redesign/walker-street.jpg", alt: "A walker checking flyers beside a brick letterbox on a leafy street" }}
      />

      <SectionGroup photo={{ src: "/images/redesign/letterbox-close.jpg", alt: "A hand posting a flyer into a steel letterbox" }}>
        <Section title="How letterbox distribution works" first>
          <p className="text-lg text-ink">
            It&rsquo;s one of the most direct ways to reach local households: your flyer is in their hands
            the moment they check the mail.
          </p>
          <p>
            South East Flyers plans and delivers the drop for you. You provide the flyers and choose the areas; we
            handle route planning, door-to-door delivery, GPS tracking and reporting. Campaigns start from 1,000
            flyers, scaling up for larger runs across Melbourne&rsquo;s south-east and east. See the{" "}
            <TextLink href="/melbourne/flyer-distribution-melbourne">suburbs we cover</TextLink>.
          </p>
        </Section>

        <Section title="Exclusive drops, not shared bundles">
          <p>
            Most letterbox services run shared drops: your flyer is collated with other advertisers&rsquo; material and
            delivered as one bundle. It is cheaper per home because several businesses split the walk.
          </p>
          <p>
            Every South East Flyers drop is exclusive. A walker carries only your flyer on the route, so it lands on its
            own instead of inside a pile of catalogues. It costs a little more than a shared drop, which is worth it
            when you need the phone to ring.
          </p>
        </Section>
      </SectionGroup>

      <HowItWorks
        title="The letterbox drop process"
        steps={[
          { title: "Select your suburbs", body: "Choose the suburbs and areas you want to reach. We'll help you shape the most practical coverage for your quantity and budget." },
          { title: "We plan the drop", body: "We map the streets and routes across your target area and confirm the schedule for your campaign." },
          { title: "We deliver door to door", body: "Walkers and e-bike distributors work street by street, placing one flyer in each letterbox and skipping every “No Junk Mail” sign." },
          { title: "You receive reporting", body: "Each run is tracked via the Strava app, and you get a report with the route map and the streets covered." },
        ]}
      />

      <section aria-labelledby="why-title" className="on-dark grid bg-teal-deep text-white lg:grid-cols-2">
        <Reveal className="relative min-h-[380px] overflow-hidden lg:order-2 lg:min-h-[760px]">
          <Image
            src="/images/redesign/delivery-real.jpg"
            alt="A South East Flyers distributor delivering to a brick letterbox on a Melbourne footpath"
            width={700}
            height={460}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </Reveal>
        <Reveal delay={100} className="flex flex-col justify-center gap-[clamp(32px,3.6vw,52px)] px-[clamp(20px,4vw,48px)] py-[clamp(56px,7vw,104px)] lg:pl-[max(48px,calc((100vw-1248px)/2))] lg:pr-[clamp(48px,6vw,96px)]">
          <h2 id="why-title" className="m-0 font-display text-[clamp(36px,5vw,72px)] leading-[1.02]">
            Why choose our letterbox distribution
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
        <Callout title="Exclusive by default">
          <p className="m-0">
            Every drop is exclusive, with no other advertisers&rsquo; flyers in the run. It pairs with{" "}
            <TextLink href="/services/flyer-distribution">flyer distribution</TextLink>,{" "}
            <TextLink href="/services/pamphlet-delivery">pamphlet delivery</TextLink> and{" "}
            <TextLink href="/services/targeted-flyer-distribution">targeted distribution</TextLink>. Get a price on the{" "}
            <TextLink href="/letterbox-drop-cost">letterbox drop cost</TextLink> page. For{" "}
            <TextLink href="/">flyer distribution Melbourne</TextLink>, start on the homepage. For{" "}
            <TextLink href="/letterbox-drop-cost">letterbox drop</TextLink> and{" "}
            <TextLink href="/letterbox-drop-cost">letter box drop</TextLink> pricing, start on the letterbox drop cost page.
          </p>
        </Callout>
      </div>

      <QuickQuoteForm
        heading="Planning a letterbox drop?"
        lead="Tell us which suburbs you want to reach and how many flyers you have. We'll put together a free, no-obligation quote."
      />

      <SectionGroup lead={false}>
        <Section title="Letterbox drops in Melbourne, priced clearly" first>
          <p>
            If you are comparing letterbox drop advertising or asking what a letterbox drop costs, start with our{" "}
            <TextLink href="/letterbox-drop-cost">letterbox drop cost page</TextLink>. The starting price is $180 per
            1,000 flyers, and the total depends on the quantity and the suburbs you want. We will quote the streets, not
            a bundled &ldquo;share of letterbox&rdquo; you cannot see.
          </p>
        </Section>
      </SectionGroup>

      <FAQSection
        items={faqs}
        title="Letterbox distribution FAQs"
        subtitle="Common questions about letterbox drops across Melbourne's south-east and eastern suburbs."
      />
    </>
  );
}

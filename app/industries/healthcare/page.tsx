import type { Metadata } from "next";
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
  TextLink,
  JsonLd,
  HowItWorks,
} from "../../components/landing";

const PAGE_PATH = "/industries/healthcare";

export const metadata: Metadata = buildMeta({
    title: "Flyer Distribution for Healthcare",
    description: "Letterbox flyers for new and established healthcare practices across Melbourne's south-east and east. Exclusive, GPS-tracked delivery, from 1,000 flyers.",
    path: PAGE_PATH,
});

const useCases: { title: string; body: string }[] = [
  {
    title: "New practice awareness",
    body: "Let the surrounding neighbourhood know a new practice or clinic has opened and where to find it.",
  },
  {
    title: "Opening campaigns",
    body: "Announce a launch or relocation to the local catchment in the lead-up to opening day.",
  },
  {
    title: "Local-area awareness",
    body: "Stay visible to the households closest to your practice, the catchment most of your patients come from.",
  },
  {
    title: "Promoting a specific service",
    body: "Raise awareness of a particular service or clinic offering among nearby residents.",
  },
];

const faqs = [
  {
    question: "Can flyer distribution help a new practice or clinic?",
    answer:
      "Yes. Most patients come from the neighbourhoods around a practice, so a letterbox drop to the local catchment is a practical way to introduce a new clinic or announce an opening to the households nearby.",
  },
  {
    question: "Which suburbs should a healthcare practice target?",
    answer:
      "Usually the immediate catchment around your location, the suburbs most of your patients travel from. Tell us where you are and we'll help you map a sensible local area.",
  },
  {
    question: "Do you deliver to 'No Junk Mail' letterboxes?",
    answer:
      "No. We skip every letterbox marked 'No Junk Mail' or 'No Advertising Material', which keeps your practice's material with households happy to receive it.",
  },
  {
    question: "Do you handle the design or wording of the flyer?",
    answer:
      "No, we distribute, we don't print or write your material. You provide the printed flyers, and any professional or advertising standards that apply to healthcare content remain yours to determine.",
  },
];

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Flyer Distribution for Healthcare",
  serviceType: "Flyer Distribution",
  description:
    "Flyer and letterbox distribution for healthcare businesses across Melbourne's south-east and eastern suburbs. Local-area awareness for practices, clinics and services, GPS-tracked.",
  url: `${SITE_URL}${PAGE_PATH}`,
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: [{ "@type": "City", name: "Melbourne", containedInPlace: { "@type": "State", name: "Victoria" } }],
};

export default function Healthcare() {
  return (
    <>
      <JsonLd data={serviceLd} />

      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Industries", href: "/industries" },
          { name: "Healthcare" },
        ]}
        h1="Flyer distribution for healthcare"
        lead="Get your healthcare flyers into letterboxes around your practice with GPS-tracked flyer distribution."
        tagline="You provide the flyers. We handle the distribution."
        image={{ src: "/images/redesign/ind-health.jpg", alt: "A dentist in her clinic" }}
      />

      <FactsStrip
        stats={[
          { value: "Exclusive", label: "never bundled with other ads" },
          { value: "56", label: "suburbs covered" },
          { value: "GPS map", label: "proof of delivery, every run" },
          { value: "1,000", label: "flyers, your first test run" },
        ]}
      />

      <SectionGroup photo={{ src: "/images/redesign/letterbox-close.jpg", alt: "A hand posting a flyer into a steel letterbox" }}>
        <Section title="Reaching your local catchment" first>
          <p>
            Most patients come from the neighbourhoods around a practice. That makes letterbox distribution a
            practical way to introduce a new clinic, announce an opening or keep a local service front of mind with
            the households nearby.
          </p>
          <p>
            You provide the printed material and choose the suburbs around your practice; we deliver it and report on
            where it went. We help with the distribution; the content of your material and any professional or
            advertising standards that apply to it remain yours to determine.
          </p>
        </Section>
      </SectionGroup>

      <div className="on-dark section-pad bg-teal-deep px-[clamp(20px,4vw,48px)] text-white">
        <Reveal as="section" className="mx-auto flex max-w-[1248px] flex-col gap-[clamp(36px,4vw,60px)]">
          <h2 className="m-0 max-w-[900px] font-display text-[clamp(36px,5vw,72px)] leading-[1.02]">
            Common healthcare campaigns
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

      <SectionGroup lead={false}>
        <Section title="Dental, GP and vet clinics">
          <p>
            We run drops for <TextLink href="/industries/dentists">dental clinics</TextLink>,{" "}
            <TextLink href="/industries/medical-clinics">GP and medical centres</TextLink> and{" "}
            <TextLink href="/industries/vets">vet clinics</TextLink>. Each has its own page on how that kind of practice
            plans a drop to the households closest to it.
          </p>
          <p>
            Family suburbs like <TextLink href="/melbourne/flyer-distribution-bentleigh">Bentleigh</TextLink>,{" "}
            <TextLink href="/melbourne/flyer-distribution-glen-waverley">Glen Waverley</TextLink> and{" "}
            <TextLink href="/melbourne/flyer-distribution-mount-waverley">Mount Waverley</TextLink> suit clinics taking new
            patients, since school-age families mean steady local demand.
          </p>
          <p>
            Around <TextLink href="/melbourne/flyer-distribution-box-hill">Box Hill</TextLink> and Glen Waverley, a clinic
            with Mandarin- or Cantonese-speaking staff can say so on the flyer, and many print one side in Chinese. A
            single new patient who stays for years makes a local drop one of the better-value ways a practice can grow.
          </p>
        </Section>

        <Section title="Where this fits">
          <p>
            Campaigns run through our <TextLink href="/services/letterbox-distribution">letterbox drop</TextLink>{" "}
            and <TextLink href="/services/targeted-flyer-distribution">targeted distribution</TextLink> services, are{" "}
            <TextLink href="/services/gps-tracked-flyer-distribution">GPS-tracked</TextLink>, and run across the{" "}
            <TextLink href="/melbourne/flyer-distribution-melbourne">suburbs we cover</TextLink>.
          </p>
        </Section>
      </SectionGroup>

      <div className="max-w-[1344px] mx-auto px-[clamp(20px,4vw,48px)] pt-10 pb-[clamp(76px,8.4vw,124px)]">
        <Callout title="Healthcare across Melbourne">
          <p className="m-0">
            Every drop is exclusive, with no other advertisers&rsquo; flyers in the run. Get a price on the{" "}
            <TextLink href="/letterbox-drop-cost">letterbox drop cost</TextLink> page, or see how{" "}
            <TextLink href="/industries/dentists">dental</TextLink> and{" "}
            <TextLink href="/industries/medical-clinics">medical clinics</TextLink> plan a drop.
          </p>
        </Callout>
      </div>

      <HowItWorks />

      <QuickQuoteForm
        heading="Grow awareness in your local area"
        lead="Tell us the suburbs around your practice and your flyer quantity for a free, no-obligation quote."
      />

      <FAQSection
        items={faqs}
        title="Healthcare distribution FAQs"
        subtitle="Common questions from practices and clinics."
      />
    </>
  );
}

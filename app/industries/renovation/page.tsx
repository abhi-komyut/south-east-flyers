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

const PAGE_PATH = "/industries/renovation";

export const metadata: Metadata = buildMeta({
    title: "Renovation Flyers Melbourne | South East Flyers",
    description: "Renovation flyers for kitchen, bathroom and whole-home renovators, delivered on their own to older homes in Melbourne's south-east. From 1,000 flyers.",
    path: PAGE_PATH,
    absoluteTitle: true,
});

const faqs = [
  {
    question: "Do renovation flyers bring in enquiries?",
    answer:
      "Yes, when they reach owners of homes that are due for work. Most people think about a new kitchen or bathroom for a year or more before they call anyone, so a flyer that arrives more than once keeps your name in that decision.",
  },
  {
    question: "When is the best time for a renovation letterbox drop?",
    answer:
      "Late summer and early autumn suit owners who want work finished before winter or Christmas. Another good window is right after the spring selling season, when new owners start changing the house they just bought.",
  },
  {
    question: "Should I advertise kitchens and bathrooms on the same flyer?",
    answer:
      "Only if you do both well. One room with a strong before-and-after photo beats a list of services, so many renovators alternate kitchen and bathroom drops.",
  },
  {
    question: "Can you deliver around a renovation I'm finishing?",
    answer:
      "Yes. Neighbours have watched the skip bin and the trades come and go, and many are curious about the result. A 1,000-flyer drop around the job turns that curiosity into quote requests.",
  },
  {
    question: "Which homes should a renovation drop target?",
    answer:
      "Houses built from the 1960s to the 1990s with original kitchens and bathrooms, common in Bentleigh, Glen Waverley and Mount Waverley. Tell us your suburbs and we'll suggest streets.",
  },
];

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Flyer distribution for renovators",
  serviceType: "Flyer distribution",
  audience: { "@type": "BusinessAudience", name: "Renovation businesses" },
  url: `${SITE_URL}${PAGE_PATH}`,
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: { "@type": "City", name: "Melbourne", containedInPlace: { "@type": "State", name: "Victoria" } },
};

export default function Renovation() {
  return (
    <>
      <JsonLd data={serviceLd} />

      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Industries", href: "/industries" },
          { name: "Home Services", href: "/industries/home-services" },
          { name: "Renovation" },
        ]}
        h1="Renovation flyers for Melbourne renovators"
        lead="Get your renovation flyers into letterboxes around the homes due for work with GPS-tracked flyer distribution."
        image={{ src: "/images/redesign/walker-street.jpg", alt: "A walker checking flyers beside a brick letterbox on a leafy street" }}
      />

      <FactsStrip
        stats={[
          { value: "Exclusive", label: "never bundled with other ads" },
          { value: "56", label: "suburbs covered" },
          { value: "1,000", label: "flyers, your first test run" },
          { value: "GPS map", label: "proof of delivery, every run" },
        ]}
      />

      <SectionGroup photo={{ src: "/images/redesign/letterbox-close.jpg", alt: "A hand posting a flyer into a steel letterbox" }}>
        <Section title="A long decision, won by familiarity" first>
          <p>
            Nobody books a new kitchen after seeing one ad. Owners collect ideas, visit showrooms and talk it through
            for months. The renovator who gets the call is often the one whose name has turned up more than once in
            that time.
          </p>
          <p>
            Repeat letterbox drops are built for that. A flyer that arrives on its own gets read, and a second and third
            one in the same streets build the familiarity that turns into an enquiry when the owner is finally ready.
          </p>
        </Section>

        <Section title="Homes that are due for work">
          <p>
            The best streets for renovation work are full of houses from the 1960s to the 1990s, many still with their
            original kitchens, bathrooms and laundries. Across our service area that describes much of{" "}
            <TextLink href="/melbourne/flyer-distribution-bentleigh">Bentleigh</TextLink>,{" "}
            <TextLink href="/melbourne/flyer-distribution-glen-waverley">Glen Waverley</TextLink> and{" "}
            <TextLink href="/melbourne/flyer-distribution-mount-waverley">Mount Waverley</TextLink>.
          </p>
          <p>
            Period homes in suburbs like <TextLink href="/melbourne/flyer-distribution-malvern">Malvern</TextLink> and{" "}
            <TextLink href="/melbourne/flyer-distribution-camberwell">Camberwell</TextLink> need a different pitch. Those
            owners want an extension that respects the original house, so show heritage work, not a flat-pack kitchen.
          </p>
        </Section>

        <Section title="When owners start planning">
          <Bullets
            items={[
              <><strong>Late summer to autumn:</strong> owners who want the work done before winter or Christmas start getting quotes.</>,
              <><strong>After a purchase:</strong> new owners often renovate in the first year. Drops in streets with recent sales reach them early.</>,
              <><strong>Before selling:</strong> owners preparing for the spring market look for quick bathroom and kitchen updates in winter.</>,
            ]}
          />
        </Section>

        <Section title="What sells a renovation on paper">
          <Bullets
            items={[
              <><strong>One before-and-after photo</strong> of a real job, ideally in the same suburb.</>,
              <><strong>A typical timeframe</strong>, such as &ldquo;most bathrooms done in three weeks&rdquo;, if it is true for you.</>,
              <><strong>Your registration and warranty</strong>, so owners can check you before calling.</>,
              <><strong>A free design consult</strong> as the call to action, rather than a price.</>,
            ]}
          />
          <p>
            Kitchen renovation flyers and bathroom renovation marketing can share a route but rarely a flyer. Pick one
            room per drop and alternate.
          </p>
        </Section>

        <Section title="Renovation flyers you can measure">
          <p>
            Because renovation decisions take months, a flyer may bring a call long after it was delivered. Put a short
            offer code on each drop, such as a free design consult, and ask every enquiry where they heard about you.
          </p>
          <p>
            Keep a simple list of enquiries by street and month. Matched against the GPS report for each run, it shows
            which suburbs respond to your work. Most renovators find two or three pockets that keep producing jobs, and
            that is where the next drops should go.
          </p>
        </Section>
      </SectionGroup>

      <div className="max-w-[1344px] mx-auto px-[clamp(20px,4vw,48px)] pt-10 pb-[clamp(76px,8.4vw,124px)]">
        <Callout title="Renovators across Melbourne">
          <p className="m-0">
            Every drop is exclusive, with no other advertisers&rsquo; flyers in the run. Original kitchens and bathrooms
            fill the homes of <TextLink href="/melbourne/flyer-distribution-bentleigh">Bentleigh</TextLink>,{" "}
            <TextLink href="/melbourne/flyer-distribution-glen-waverley">Glen Waverley</TextLink> and{" "}
            <TextLink href="/melbourne/flyer-distribution-mount-waverley">Mount Waverley</TextLink>. Get a price on the{" "}
            <TextLink href="/letterbox-drop-cost">letterbox drop cost</TextLink> page, or see{" "}
            <TextLink href="/industries/home-services">home services</TextLink> for other trades like{" "}
            <TextLink href="/industries/builders">builders</TextLink>.
          </p>
        </Callout>
      </div>

      <HowItWorks />

      <QuickQuoteForm
        heading="Reach the homes that need a renovation"
        lead="Tell us your suburbs and recent jobs. We'll quote with a quick turnaround."
      />

      <FAQSection items={faqs} title="Renovation letterbox drop FAQs" />
    </>
  );
}

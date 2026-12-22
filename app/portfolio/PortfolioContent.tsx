import Image from "next/image";
import Link from "next/link";
import ClientFilter from "../components/ClientFilter";
import Reveal from "../components/Reveal";

const steps = [
  {
    number: "01",
    title: "Get a quote",
    description: "Tell us your target suburbs, quantity and timeline. We'll send a detailed quote with a quick turnaround.",
  },
  {
    number: "02",
    title: "We distribute",
    description: "Our walkers and e-bike riders deliver your flyers street by street, recording each route in Strava.",
  },
  {
    number: "03",
    title: "Get your report",
    description: "Receive a GPS report with the route map and the streets covered.",
  },
];

const commitments = [
  {
    title: "Fast starts when you need them",
    description:
      "Urgent campaigns can start within 48 hours of your flyers arriving, once the streets are confirmed.",
  },
  {
    title: "No Junk Mail compliance",
    description:
      "We respect every \"No Junk Mail\" sign. Our walkers check each letterbox, keeping your brand compliant and reputable.",
  },
  {
    title: "Strict anti-bundling policy",
    description: "Your flyer is never bundled with competing ads, so your message stands out instead of getting buried.",
  },
];

export default function PortfolioContent() {
  return (
    <>
      <section aria-labelledby="page-title" className="bg-teal-deep text-white px-[clamp(20px,4vw,48px)] pt-[clamp(56px,6vw,96px)] pb-[clamp(48px,5vw,72px)]">
        <div className="max-w-[1248px] mx-auto flex flex-col gap-[clamp(48px,6vw,88px)]">
          <div className="hero-stagger grid items-end gap-x-[72px] gap-y-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <h1 id="page-title" className="m-0 font-display text-[clamp(52px,9vw,136px)] leading-[0.92]">
              Our clients
            </h1>
            <p className="m-0 text-[clamp(17px,1.4vw,20px)] leading-[1.6] text-white/90">
              We work with recognised real estate, healthcare and trades brands across Melbourne&rsquo;s south-east
              and eastern suburbs, delivering every flyer exclusively and tracking every run by GPS.
            </p>
          </div>
          <dl className="m-0 grid gap-x-10 gap-y-7 sm:grid-cols-3">
            <div className="flex flex-col-reverse justify-end border-t border-white/35 pt-5">
              <dt className="text-[16px] text-white/85">No bundling, ever</dt>
              <dd className="mb-1.5 font-display text-[clamp(32px,3.8vw,54px)] leading-[1]">Exclusive</dd>
            </div>
            <div className="flex flex-col-reverse justify-end border-t border-white/35 pt-5">
              <dt className="text-[16px] text-white/85">Runs GPS-tracked</dt>
              <dd className="mb-1.5 font-display text-[clamp(32px,3.8vw,54px)] leading-[1] [font-variant-numeric:tabular-nums]">100%</dd>
            </div>
            <div className="flex flex-col-reverse justify-end border-t border-white/35 pt-5">
              <dt className="text-[16px] text-white/85">Start from</dt>
              <dd className="mb-1.5 font-display text-[clamp(32px,3.8vw,54px)] leading-[1] [font-variant-numeric:tabular-nums]">1,000 flyers</dd>
            </div>
          </dl>
        </div>
      </section>

      <section aria-label="Trusted by Melbourne businesses" className="px-[clamp(20px,4vw,48px)] section-pad">
        <div className="max-w-[1248px] mx-auto">
          <ClientFilter heading="Trusted by Melbourne businesses" />
        </div>
      </section>

      <section aria-labelledby="how-title" className="bg-cream px-[clamp(20px,4vw,48px)] section-pad">
        <div className="max-w-[1248px] mx-auto flex flex-col gap-12">
          <Reveal className="flex flex-col gap-3.5">
            <h2 id="how-title" className="m-0 font-display text-[clamp(36px,5vw,72px)] leading-[1.02]">
              How it works
            </h2>
            <p className="m-0 text-[17px] text-body">Three simple steps from quote to campaign report.</p>
          </Reveal>
          <ol className="m-0 flex list-none flex-col p-0">
            {steps.map((step, i) => (
              <Reveal as="li" key={step.number} delay={i * 80} className="grid items-baseline gap-x-10 gap-y-2 border-t border-[rgba(16,48,47,0.25)] py-[clamp(24px,2.8vw,40px)] md:grid-cols-[110px_minmax(0,1fr)_minmax(0,1.3fr)]">
                <span className="font-display text-[clamp(38px,4vw,56px)] leading-none text-navy">{step.number}</span>
                <h3 className="m-0 font-display text-[clamp(24px,2.5vw,36px)] leading-[1.1]">{step.title}</h3>
                <p className="m-0 text-[17px] leading-[1.6] text-body">{step.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="commit-title" className="grid bg-teal-deep text-white lg:grid-cols-2">
          <Reveal className="relative min-h-[380px] overflow-hidden lg:min-h-[760px]">
            <Image
              src="/images/redesign/ebike-lg.jpg"
              alt="An e-bike distributor at a letterbox on a residential street"
              width={1200}
              height={1200}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </Reveal>
          <Reveal delay={100} className="flex flex-col justify-center gap-[clamp(32px,3.6vw,52px)] px-[clamp(20px,4vw,48px)] py-[clamp(56px,7vw,104px)] lg:pl-[clamp(48px,6vw,96px)] lg:pr-[max(48px,calc((100vw-1248px)/2))]">
            <h2 id="commit-title" className="m-0 font-display text-[clamp(36px,5vw,72px)] leading-[1.02]">
              Our commitment to quality
            </h2>
            <dl className="m-0 flex flex-col gap-6">
              {commitments.map((c) => (
                <div key={c.title} className="border-t border-white/25 pt-6">
                  <dt className="mb-1.5 text-[21px] font-semibold">{c.title}</dt>
                  <dd className="m-0 text-[17px] leading-relaxed text-[#D3E6E6]">{c.description}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
      </section>

      <section aria-labelledby="cta-title" className="bg-navy text-white px-[clamp(20px,4vw,48px)] section-pad">
        <Reveal className="max-w-[1248px] mx-auto flex flex-wrap gap-8 gap-x-16 items-center justify-between">
          <div className="flex-[1_1_480px] flex flex-col gap-4">
            <h2 id="cta-title" className="m-0 font-display text-[clamp(32px,3.6vw,50px)] leading-[1.08]">
              Join our growing client list
            </h2>
            <p className="m-0 text-[17px] leading-[1.7] text-white/85 max-w-[520px]">
              Get in touch to find out how we can deliver your next campaign, or see how{" "}
              <Link href="/services/letterbox-distribution" className="text-white underline">letterbox drops</Link> work,
              what a{" "}
              <Link href="/letterbox-drop-cost" className="text-white underline">letterbox drop costs</Link>, and the{" "}
              <Link href="/melbourne/flyer-distribution-melbourne" className="text-white underline">suburbs we cover</Link>.
              New to us? Start with our{" "}
              <Link href="/" className="text-white underline">flyer distribution across Melbourne</Link>.
            </p>
          </div>
          <div className="flex flex-wrap gap-3.5">
            <Link
              href="/contact"
              data-quote-cta
              className="press inline-flex items-center min-h-[54px] px-[30px] rounded-btn bg-cta text-ink no-underline font-heading font-bold text-base hover:bg-cta-hover transition-colors"
            >
              Get a free quote
            </Link>
            <a
              href="tel:+61402824070"
              className="press inline-flex items-center min-h-[54px] px-[26px] rounded-btn border border-white/60 text-white no-underline font-heading font-semibold text-base [font-variant-numeric:tabular-nums] hover:bg-white/10 transition-colors"
            >
              Call 0402 824 070
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}

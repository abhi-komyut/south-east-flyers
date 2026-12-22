import Reveal from "./Reveal";

export interface FAQItem {
  question: string;
  answer: string;
}

/**
 * Reusable FAQ block that also emits FAQPage JSON-LD for the questions it
 * renders. Keep the answers genuinely useful — the schema mirrors exactly
 * what's on the page, so don't add questions here that aren't shown.
 * Two-column layout: title left, native <details> on the right (first one
 * open). Closed answers are still in the server-rendered HTML.
 */
export default function FAQSection({
  items,
  title = "Frequently asked questions",
  subtitle,
}: {
  items: FAQItem[];
  title?: string;
  subtitle?: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <section className="section-pad px-[clamp(20px,4vw,48px)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-[1248px] mx-auto flex flex-wrap gap-12 gap-x-[88px]">
        <Reveal className="flex-[1_1_300px] flex flex-col gap-[18px]">
          <h2 className="m-0 font-display text-[clamp(34px,4.3vw,60px)] leading-[1.1]">
            {title}
          </h2>
          {subtitle && <p className="m-0 text-[17px] leading-relaxed text-body">{subtitle}</p>}
        </Reveal>
        <div className="flex-[1.6_1_480px]">
          {items.map((faq, index) => (
            <details key={index} open={index === 0} className="faq-item border-t border-field-border last:border-b">
              <summary className="py-[22px] text-[20px] font-semibold leading-[1.3]">{faq.question}</summary>
              <p className="m-0 max-w-[68ch] pb-6 text-[17px] leading-[1.65] text-body">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

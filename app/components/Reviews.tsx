import Reveal from "./Reveal";

const GOOGLE_BUSINESS_PROFILE_URL = "https://www.google.com/maps?cid=8544824952808222739";

function Stars() {
  return (
    <div role="img" aria-label="Rated 5 out of 5 stars" className="flex gap-1 text-cta">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.5l2.72 5.86 6.43.62-4.84 4.28 1.4 6.3L12 16.9l-5.71 3.17 1.4-6.3L2.85 9.48l6.43-.62z" />
        </svg>
      ))}
    </div>
  );
}

// Copied word for word from our Google Business Profile reviews: do not edit the quote text.
const SHORT = [
  {
    name: "Manav Patel",
    quote:
      "Best marketing and advertising solution and quality letter drops managed by Mr. Abhi. Highly recommended whether it's real-estate business or any trade promotion or any local or small businesses, provides good quotes and quality work at the same time. Highly Recommended",
  },
  {
    name: "Vrushii",
    quote:
      "Excellent flyer distribution service! The team is professional, reliable and efficient. They provide quality letterbox drops and flyer distribution, ensuring flyers are delivered across the targeted areas on time. Great communication, attention to detail and a smooth overall experience. Highly recommended for anyone looking for a trustworthy flyer distribution service!",
  },
];

export default function Reviews({ title = "What our clients say" }: { title?: string }) {
  return (
    <section aria-label={title} className="section-pad px-[clamp(20px,4vw,48px)]">
      <div className="max-w-[1248px] mx-auto flex flex-col gap-[clamp(32px,3.6vw,52px)]">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <div className="flex flex-col gap-3">
            <h2 className="m-0 font-display text-[clamp(34px,4.3vw,60px)] leading-[1.04]">{title}</h2>
            <p className="m-0 text-[17px] text-muted">Word for word from our Google reviews.</p>
          </div>
          <a href={GOOGLE_BUSINESS_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold text-navy underline underline-offset-4 hover:text-teal-deep">
            Read all our Google reviews
          </a>
        </div>
        <div className="grid gap-[18px] lg:grid-cols-2">
          <Reveal as="figure" className="m-0 flex flex-col gap-[22px] rounded-card bg-teal-deep p-[clamp(24px,3vw,44px)] text-white">
            <Stars />
            <blockquote className="m-0 text-[clamp(18px,1.6vw,22px)] leading-[1.5] text-[#B9D6D5]">
              &ldquo;We used South East Flyers &amp; Marketing Solutions to distribute approximately 20,000 flyers for our window cleaning business across Kew, Toorak and Malvern. The results were fantastic.{" "}
              <span className="font-semibold text-white">
                We received numerous quote requests following the letterbox drops, which generated enough work to keep us busy for approximately 45 days.
              </span>{" "}
              Abhishek and his team were professional, reliable and easy to communicate with throughout the campaign. Highly recommend South East Flyers &amp; Marketing Solutions to any local business looking for effective letterbox distribution and flyer marketing in Melbourne.&rdquo;
            </blockquote>
            <figcaption className="mt-auto leading-snug">
              <span className="block font-semibold">pure shine</span>
              <span className="text-[15px] text-[#B9D6D5]">Google review</span>
            </figcaption>
          </Reveal>
          <div className="flex flex-col gap-[18px]">
            {SHORT.map((r, i) => (
              <Reveal as="figure" key={r.name} delay={80 * (i + 1)} className="m-0 flex flex-1 flex-col gap-3.5 rounded-card bg-cream p-[clamp(22px,2.2vw,32px)]">
                <Stars />
                <blockquote className="m-0 text-[17px] leading-[1.5]">&ldquo;{r.quote}&rdquo;</blockquote>
                <figcaption className="mt-auto leading-snug">
                  <span className="block font-semibold">{r.name}</span>
                  <span className="text-[15px] text-body">Google review</span>
                </figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

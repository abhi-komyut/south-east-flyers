import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import QuickQuoteForm from "../components/QuickQuoteForm";
import { posts } from "./posts";
import { buildMeta, PageHero, TextLink } from "../components/landing";

export const metadata: Metadata = {
  ...buildMeta({
    title: "Letterbox and Flyer Tips",
    description:
      "Tips on letterbox drops and flyer distribution in Melbourne's south-east and east, from South East Flyers.",
    path: "/blog",
  }),
  keywords: [
    "letterbox distribution blog",
    "flyer marketing tips",
    "letterbox advertising Melbourne",
    "flyer distribution Melbourne",
    "leaflet distribution Australia",
  ],
};

// Card photos; posts carry their own `image` for structured data only.
const COVERS = ["/images/redesign/letterbox-close.jpg", "/images/redesign/delivery-real.jpg"];

export default function BlogPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "Blog" }]}
        h1="Letterbox and flyer tips"
        lead="Insights, tips and news about letterbox distribution and flyer marketing across Melbourne's south-east and eastern suburbs."
      />

      <section aria-labelledby="latest" className="section-pad px-[clamp(20px,4vw,48px)]">
        <div className="mx-auto flex max-w-[1248px] flex-col gap-[clamp(36px,4vw,60px)]">
          <h2 id="latest" className="m-0 font-display text-[clamp(36px,5vw,72px)] leading-[1.02]">Latest articles</h2>
          <div className="grid gap-x-[18px] gap-y-12 md:grid-cols-2">
            {posts.map((post, i) => (
              <article key={post.slug} className="tile flex flex-col gap-4">
                <div className="wipe relative aspect-[4/3] overflow-hidden rounded-card bg-teal-deep">
                  <Image src={COVERS[i % COVERS.length]} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                </div>
                <p className="m-0 mt-2 text-[15px] text-muted [font-variant-numeric:tabular-nums]">
                  {new Date(post.date).toLocaleDateString("en-AU", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
                <h3 className="m-0 font-display text-[clamp(26px,2.8vw,40px)] leading-[1.08]">
                  <Link href={`/blog/${post.slug}`} className="text-ink no-underline hover:underline">
                    {post.title}
                  </Link>
                </h3>
                <p className="m-0 max-w-[56ch] text-[17px] leading-[1.6] text-body">{post.excerpt}</p>
                <p className="m-0 font-semibold"><TextLink href={`/blog/${post.slug}`}>Read more</TextLink></p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <QuickQuoteForm
        heading="Ready to plan a flyer campaign?"
        lead="Tell us your target suburbs and flyer quantity for a free, no-obligation quote."
      />
    </>
  );
}

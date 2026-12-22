import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";

const SITE_URL = "https://www.southeastflyers.com.au";
const TITLE = "Page not found | South East Flyers";
const DESCRIPTION =
  "That page isn't on South East Flyers. Go to the homepage or contact us for a letterbox drop quote.";

export async function generateMetadata(): Promise<Metadata> {
  const pathname = (await headers()).get("x-pathname") ?? "";
  return {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: null },
    robots: { index: false, follow: true },
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      url: `${SITE_URL}${pathname}`,
      siteName: "South East Flyers and Marketing Solutions",
      locale: "en_AU",
      type: "website",
      images: [{ url: `${SITE_URL}/og-logo.jpg`, width: 1200, height: 630, alt: "South East Flyers and Marketing Solutions" }],
    },
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description: DESCRIPTION,
      images: [`${SITE_URL}/og-logo.jpg`],
    },
  };
}

export default function NotFound() {
  return (
    <section className="min-h-[60vh] flex items-center bg-white">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <p className="text-sm uppercase tracking-widest text-gray-400 mb-4">
          404
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-black mb-4 font-display">
          That page isn&rsquo;t in our service area.
        </h1>
        <p className="text-gray-600 mb-8">
          The page you&rsquo;re looking for doesn&rsquo;t exist or has moved. Try the
          Melbourne coverage page, or get in touch for a quote.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-block bg-cta text-white font-semibold px-6 py-3 rounded transition-all duration-200 hover:bg-cta-hover hover:scale-[1.02]"
          >
            Back to Home
          </Link>
          <Link
            href="/melbourne/flyer-distribution-melbourne"
            className="inline-block border border-navy text-navy font-semibold px-6 py-3 rounded transition-all duration-200 hover:bg-navy hover:text-white"
          >
            See the suburbs we cover
          </Link>
        </div>
      </div>
    </section>
  );
}

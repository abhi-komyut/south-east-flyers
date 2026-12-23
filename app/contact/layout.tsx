import type { Metadata } from "next";
import { buildMeta, JsonLd } from "../components/landing";

export const metadata: Metadata = buildMeta({
  title: "Contact Us | Get a Letterbox Quote | South East Flyers",
  description:
    "Get a free, no-obligation quote for a letterbox drop in Melbourne's south-east and east. Call 0402 824 070. We respond within 1 hour.",
  path: "/contact",
  absoluteTitle: true,
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "ContactPage", "@id": "https://www.southeastflyers.com.au/contact#webpage", url: "https://www.southeastflyers.com.au/contact", name: "Contact South East Flyers", isPartOf: { "@id": "https://www.southeastflyers.com.au/#website" }, about: { "@id": "https://www.southeastflyers.com.au/#organization" }, inLanguage: "en-AU" },
            { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.southeastflyers.com.au/" }, { "@type": "ListItem", position: 2, name: "Contact", item: "https://www.southeastflyers.com.au/contact" }] },
          ],
        }}
      />
      {children}
    </>
  );
}

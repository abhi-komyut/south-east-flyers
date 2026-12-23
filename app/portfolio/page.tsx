import type { Metadata } from "next";
import PortfolioContent from "./PortfolioContent";
import { buildMeta, JsonLd } from "../components/landing";

export const metadata: Metadata = buildMeta({
  title: "Our Clients",
  description:
    "Clients include Ray White, McGrath and Belle Property. Exclusive, GPS-tracked letterbox drops across Melbourne's south-east and east.",
  path: "/portfolio",
});

export default function Portfolio() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", ...{ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.southeastflyers.com.au/" }, { "@type": "ListItem", position: 2, name: "Our clients", item: "https://www.southeastflyers.com.au/portfolio" }] } }} />
      <PortfolioContent />
    </>
  );
}

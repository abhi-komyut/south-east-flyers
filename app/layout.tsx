import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MobileCallBar from "./components/MobileCallBar";
import Analytics from "./components/Analytics";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Flyer Distribution Melbourne | South East Flyers",
    template: "%s | South East Flyers",
  },
  description:
    "Flyer distribution in Melbourne's south-east and east: exclusive, GPS-tracked letterbox drops, never bundled. Free quote, quick turnaround.",
  keywords: [
    "flyer distribution melbourne",
    "letterbox drops melbourne",
    "letterbox distribution melbourne",
    "leaflet distribution melbourne",
    "pamphlet distribution",
    "letterbox advertising",
    "letterbox marketing",
    "flyer delivery service",
    "catalogue distribution melbourne",
    "GPS tracked flyer distribution",
    "no junk mail compliant distribution",
    "targeted letterbox distribution",
    "unaddressed mail distribution",
    "real estate flyer distribution",
    "letterbox drop service",
  ],
  metadataBase: new URL("https://www.southeastflyers.com.au"),
  alternates: {
    canonical: "https://www.southeastflyers.com.au",
  },
  openGraph: {
    title: "Flyer Distribution Melbourne | South East Flyers",
    description:
      "Exclusive, GPS-tracked flyer distribution and letterbox drops across Melbourne's south-east and eastern suburbs. Never bundled, from 1,000 flyers.",
    url: "https://www.southeastflyers.com.au",
    siteName: "South East Flyers and Marketing Solutions",
    locale: "en_AU",
    type: "website",
    images: [
      {
        url: "/og-logo.jpg",
        width: 1200,
        height: 630,
        alt: "South East Flyers and Marketing Solutions",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const SITE_URL = "https://www.southeastflyers.com.au";

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "South East Flyers and Marketing Solutions",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/og-logo.jpg`,
  description:
    "Exclusive, GPS-tracked flyer distribution and letterbox drops across Melbourne's south-east and eastern suburbs. Never bundled.",
  telephone: "+61402824070",
  sameAs: [
    "https://www.linkedin.com/company/south-east-flyers-and-marketing-solutions",
    "https://www.google.com/maps?cid=8544824952808222739",
  ],
  email: "abhiram@southeastflyers.com.au",
  taxID: "43 677 152 048",
  areaServed: [
    { "@type": "AdministrativeArea", name: "City of Bayside", containedInPlace: { "@type": "State", name: "Victoria" } },
    { "@type": "AdministrativeArea", name: "City of Glen Eira", containedInPlace: { "@type": "State", name: "Victoria" } },
    { "@type": "AdministrativeArea", name: "City of Port Phillip", containedInPlace: { "@type": "State", name: "Victoria" } },
    { "@type": "AdministrativeArea", name: "City of Stonnington", containedInPlace: { "@type": "State", name: "Victoria" } },
    { "@type": "AdministrativeArea", name: "City of Boroondara", containedInPlace: { "@type": "State", name: "Victoria" } },
    { "@type": "AdministrativeArea", name: "City of Monash", containedInPlace: { "@type": "State", name: "Victoria" } },
    { "@type": "AdministrativeArea", name: "City of Kingston", containedInPlace: { "@type": "State", name: "Victoria" } },
    { "@type": "AdministrativeArea", name: "City of Whitehorse", containedInPlace: { "@type": "State", name: "Victoria" } },
    { "@type": "Place", name: "Doncaster, Victoria" },
    { "@type": "Place", name: "Doncaster East, Victoria" },
    { "@type": "Place", name: "Noble Park, Victoria" },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+61402824070",
    contactType: "sales",
    areaServed: "South-east and eastern Melbourne",
    availableLanguage: "English",
  },
};

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "South East Flyers and Marketing Solutions",
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-AU",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:bg-navy focus:text-white focus:px-4 focus:py-2 focus:rounded"
        >
          Skip to content
        </a>
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
        />
        <Header />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
        <MobileCallBar />
      </body>
    </html>
  );
}

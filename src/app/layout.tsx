import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { company, isTBD, services, text } from "@/content/site";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["wdth"],
});

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  title: {
    default: "Atlas Express Transport | Specialized Trucking Company in Macomb, Michigan",
    template: "%s | Atlas Express Transport",
  },
  description:
    "Family-owned specialized trucking company in Macomb, Michigan. Industrial machinery, automotive and manufacturing equipment transportation. Request a freight quote today.",
  keywords: [
    "specialized trucking company Michigan",
    "trucking company Macomb Michigan",
    "specialized freight transportation Michigan",
    "industrial machinery transportation Michigan",
    "automotive equipment transportation Michigan",
    "freight transportation Michigan",
  ],
  openGraph: {
    type: "website",
    siteName: company.name,
    locale: "en_US",
    images: [{ url: "/images/logo/atlas-express-logo-dark.png", width: 1200, height: 549, alt: company.name }],
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#0e1012" };

/** LocalBusiness structured data. Unconfirmed (TBD) fields are omitted automatically. */
function jsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${company.siteUrl}/#business`,
    name: company.name,
    description: "Family-owned specialized trucking and cargo transportation company.",
    url: company.siteUrl,
    logo: `${company.siteUrl}/images/logo/atlas-express-logo-dark.png`,
    image: `${company.siteUrl}/images/logo/atlas-express-logo-dark.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: company.city,
      addressRegion: company.stateCode,
      addressCountry: "US",
      ...(isTBD(company.streetAddress) ? {} : { streetAddress: text(company.streetAddress) }),
      ...(isTBD(company.postalCode) ? {} : { postalCode: text(company.postalCode) }),
    },
    sameAs: [company.instagram],
    makesOffer: services
      .filter((s) => s.confirmed)
      .map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title } })),
  };
  if (!isTBD(company.phone)) data.telephone = text(company.phone);
  if (!isTBD(company.email)) data.email = text(company.email);
  if (!isTBD(company.serviceArea)) data.areaServed = text(company.serviceArea);
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${inter.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd() }} />
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        {/* Phase 5: analytics goes here, loaded only after cookie/analytics consent. */}
      </body>
    </html>
  );
}

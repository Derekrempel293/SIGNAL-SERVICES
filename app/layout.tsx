import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://signal-services-marketplace.vercel.app"),
  title: {
    default: "STONE & SIGNAL | Winnipeg Jobs, Services & Local Marketplaces",
    template: "%s | STONE & SIGNAL Winnipeg",
  },
  description: "Discover Winnipeg jobs and daily shifts, find local service providers, and explore creative, delivery, mobility and freelance opportunities with STONE & SIGNAL.",
  applicationName: "STONE & SIGNAL",
  keywords: [
    "Winnipeg jobs", "Winnipeg daily jobs", "Winnipeg shift work", "Winnipeg staffing",
    "Winnipeg local services", "Winnipeg service providers", "Winnipeg freelance",
    "Winnipeg marketing services", "Winnipeg delivery", "Manitoba marketplace"
  ],
  openGraph: {
    type: "website",
    siteName: "STONE & SIGNAL",
    title: "STONE & SIGNAL | Winnipeg Jobs, Services & Local Marketplaces",
    description: "One connected network for local work, services, creative talent and mobility in Winnipeg, Manitoba.",
    locale: "en_CA",
    url: "https://signal-services-marketplace.vercel.app",
  },
  twitter: {
    card: "summary",
    title: "STONE & SIGNAL | Winnipeg",
    description: "Local jobs, services, creative talent and mobility in one connected network.",
  },
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://signal-services-marketplace.vercel.app";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "STONE & SIGNAL",
      url: siteUrl,
      logo: `${siteUrl}/signal-services-mark.svg`,
      description: "A connected local marketplace for jobs, staffing, services, creative work and mobility enquiries.",
      areaServed: { "@type": "City", name: "Winnipeg", containedInPlace: { "@type": "AdministrativeArea", name: "Manitoba, Canada" } }
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "STONE & SIGNAL",
      url: siteUrl,
      inLanguage: "en-CA",
      publisher: { "@id": `${siteUrl}/#organization` }
    }
  ]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-CA"><body>
    {children}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
  </body></html>;
}

import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./experience.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://stone-and-signal.derekrempel293.workers.dev";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "STONE & SIGNAL | Winnipeg Jobs, Services & Local Marketplaces",
    template: "%s | STONE & SIGNAL Winnipeg",
  },
  description: "Discover Winnipeg jobs and daily shifts, find local service providers, and explore creative, delivery, mobility and freelance opportunities with STONE & SIGNAL.",
  applicationName: "STONE & SIGNAL",
  alternates: { canonical: "/" },
  icons: { icon: "/stone-signal-logo.webp", apple: "/stone-signal-logo.webp" },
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
    url: siteUrl,
    images: [{ url: "/stone-signal-logo.webp", alt: "STONE & SIGNAL — Winnipeg" }],
  },
  twitter: {
    card: "summary",
    title: "STONE & SIGNAL | Winnipeg",
    description: "Local jobs, services, creative talent and mobility in one connected network.",
    images: ["/stone-signal-logo.webp"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-CA"><body>{children}</body></html>;
}

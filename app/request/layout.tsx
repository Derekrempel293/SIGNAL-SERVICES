import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Request Local Services in Winnipeg",
  description: "Tell STONE & SIGNAL what service, lesson or project help you need in Winnipeg and send a request for review.",
  alternates: { canonical: "/request" },
  openGraph: { type: "website", locale: "en_CA", title: "Request Local Help | STONE & SIGNAL", description: "Send a Winnipeg service, lesson or project enquiry to STONE & SIGNAL." },
};

export default function RequestLayout({ children }: Readonly<{ children: React.ReactNode }>) { return children; }

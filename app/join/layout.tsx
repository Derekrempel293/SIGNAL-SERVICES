import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Become a Local Service Provider in Winnipeg",
  description: "Apply to join STONE & SIGNAL as a Winnipeg service provider, freelancer, instructor, coach or creative professional.",
  alternates: { canonical: "/join" },
  openGraph: { type: "website", locale: "en_CA", title: "Join STONE & SIGNAL | Winnipeg Providers", description: "Apply to offer local services, freelance skills, lessons and coaching in Winnipeg." },
};

export default function JoinLayout({ children }: Readonly<{ children: React.ReactNode }>) { return children; }

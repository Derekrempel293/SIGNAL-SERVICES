import type { Metadata } from "next";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function JobApplyLayout({ children }: Readonly<{ children: React.ReactNode }>) { return children; }

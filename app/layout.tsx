import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "STONE & SIGNAL | Operations & Marketing Studio",
  description: "STONE & SIGNAL is a Winnipeg operations and marketing studio connecting people with local jobs, shifts and dependable services.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

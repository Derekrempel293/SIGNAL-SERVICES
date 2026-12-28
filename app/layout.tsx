import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Signal Services | Find trusted local help",
  description: "Discover dependable local service professionals for repairs, maintenance, and everyday jobs.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

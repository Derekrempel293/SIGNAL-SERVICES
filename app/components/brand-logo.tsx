import Link from "next/link";

export function BrandLogo() {
  return (
    <Link href="/" className="brandCard" aria-label="STONE & SIGNAL — Winnipeg home">
      <img src="/stone-signal-logo.webp" alt="STONE & SIGNAL — Winnipeg" />
    </Link>
  );
}

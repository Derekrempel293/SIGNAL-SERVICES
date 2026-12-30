import type { MetadataRoute } from "next";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://stone-and-signal.derekrempel293.workers.dev";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/account", "/dashboard", "/admin", "/auth/", "/api/"] }],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

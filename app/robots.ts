import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://signal-services-marketplace.vercel.app";

export default function robots(): MetadataRoute.Robots {
  // Preview deployments must not compete with the canonical production site in search.
  if (process.env.VERCEL_ENV === "preview") {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/account",
          "/dashboard",
          "/admin",
          "/employer",
          "/worker",
          "/provider",
          "/auth",
          "/api/",
        ],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

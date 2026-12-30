import type { MetadataRoute } from "next";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://stone-and-signal.derekrempel293.workers.dev";
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/jobs", "/services", "/media", "/mobility", "/freelance", "/terms", "/privacy"];
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}

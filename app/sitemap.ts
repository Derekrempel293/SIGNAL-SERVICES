import type { MetadataRoute } from "next";
const siteUrl = "https://stone-and-signal.vercel.app";
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/jobs", "/services", "/media", "/mobility", "/freelance"];
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}

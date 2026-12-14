import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date("2026-12-14"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}

import type { MetadataRoute } from "next";
import { STUDIO_CONFIG } from "@/data/studio";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = STUDIO_CONFIG.siteUrl;

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0
    }
  ];
}

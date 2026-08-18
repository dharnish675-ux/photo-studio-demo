import type { MetadataRoute } from "next";
import { STUDIO_CONFIG } from "@/data/studio";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/"
    },
    sitemap: `${STUDIO_CONFIG.siteUrl}/sitemap.xml`
  };
}

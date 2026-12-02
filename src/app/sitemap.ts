import type { MetadataRoute } from "next";
import { SERVICE_ROUTES, SITE_CONFIG } from "@/data/jadion";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const serviceEntries: MetadataRoute.Sitemap = SERVICE_ROUTES.map((service) => ({
    url: `${SITE_CONFIG.url}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [
    {
      url: SITE_CONFIG.url,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...serviceEntries,
  ];
}

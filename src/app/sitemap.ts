export const dynamic = "force-static";
import type { MetadataRoute } from "next";

const baseUrl = "https://cheapapps.cz";
// Fixed date — update this when content changes
const lastModified = new Date("2026-04-28");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // x-default points to the primary (Czech) version
    {
      url: `${baseUrl}/cs`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/en`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}

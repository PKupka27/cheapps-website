import type { MetadataRoute } from "next";

const baseUrl = "https://cheapps.cz";
// Fixed date — update this when content changes
const lastModified = new Date("2026-06-03");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/?lang=en`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
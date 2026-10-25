import type { MetadataRoute } from "next";

const baseUrl = "https://cheapps.cz";
// Fixed date — update this when content changes
const lastModified = new Date("2026-10-25");

// Jazyková verze se přepíná parametrem ?lang=en (viz src/middleware.ts), ne samostatnou cestou.
// Obě URL proto navzájem odkazují jako hreflang alternativy (včetně sebe sama).
const languages = {
  cs: `${baseUrl}/`,
  en: `${baseUrl}/?lang=en`,
  "x-default": `${baseUrl}/`,
};

// Rozpracované (DRAFT) stránky, např. /ai, sem NEPATŘÍ, dokud nejsou publikované.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages },
    },
    {
      url: `${baseUrl}/?lang=en`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: { languages },
    },
  ];
}

import type { MetadataRoute } from "next";

const baseUrl = "https://cheapps.cz";
// Fixed date — update this when content changes
const lastModified = new Date("2026-12-07");

// Jazyková verze úvodní stránky se přepíná parametrem ?lang=en (viz src/middleware.ts), ne samostatnou cestou.
// Obě URL proto navzájem odkazují jako hreflang alternativy (včetně sebe sama).
const languages = {
  cs: `${baseUrl}/`,
  en: `${baseUrl}/?lang=en`,
  "x-default": `${baseUrl}/`,
};

// /ai a stránky služeb existují jen česky (anglickou verzi nemají), proto mají hreflang jen cs + x-default
// (sami na sebe). Anglická alternativa se uvede, až bude existovat skutečný překlad.
const czechOnlyPaths = [
  "/ai",
  "/sluzby/ai-pro-firmy",
  "/sluzby/vyvoj-webu-a-aplikaci",
  "/sluzby/geo-aeo-optimalizace",
  "/sluzby/kurzy-programovani-a-ai",
  "/sluzby/modernizace-systemu",
];

// Rozpracované (DRAFT) stránky, např. /ochrana-osobnich-udaju, sem NEPATŘÍ, dokud nejsou schválené.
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
    ...czechOnlyPaths.map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: path === "/ai" || path === "/sluzby/ai-pro-firmy" ? 0.9 : 0.8,
      alternates: {
        languages: {
          cs: `${baseUrl}${path}`,
          "x-default": `${baseUrl}${path}`,
        },
      },
    })),
  ];
}

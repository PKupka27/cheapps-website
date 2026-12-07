// Stránky služeb: jediný zdroj pro Navbar a Footer (a přehled pro kontrolu sitemap.ts).
// Stránky služeb jsou jen česky, proto mají česky i anglický popisek odkazu pro anglickou úvodní stránku.
export interface ServiceLink {
  href: string;
  cs: string;
  en: string;
}

export const AI_LINK: ServiceLink = {
  href: "/ai",
  cs: "AI workshopy",
  en: "AI workshops",
};

export const SERVICE_LINKS: ServiceLink[] = [
  { href: "/sluzby/ai-pro-firmy", cs: "AI pro firmy", en: "AI for business" },
  { href: "/sluzby/vyvoj-webu-a-aplikaci", cs: "Vývoj webů a aplikací", en: "Web & app development" },
  { href: "/sluzby/geo-aeo-optimalizace", cs: "GEO a AEO optimalizace", en: "GEO & AEO optimisation" },
  { href: "/sluzby/kurzy-programovani-a-ai", cs: "Kurzy programování a AI", en: "Programming & AI courses" },
  { href: "/sluzby/modernizace-systemu", cs: "Modernizace systémů", en: "System modernisation" },
];

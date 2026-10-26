"use client";

import { useState } from "react";
import type { Translations } from "@/lib/i18n";

interface PortfolioProps {
  t: Translations;
  locale: string;
}

const projects = (locale: string) => [
  {
    name: "Antik Spomysl",
    url: "antik-spomysl.cz",
    href: "https://antik-spomysl.cz",
    descCs:
      "Komplexní platforma pro správu starožitností: e-shop, rezervační systém, zákaznická databáze a admin rozhraní s pokročilou správou produktů, objednávek a fotek.",
    descEn:
      "Full-featured antique management platform: e-shop, reservation system, customer database, and admin interface with advanced product, order, and photo management.",
    tech: ["Spring Boot", "MongoDB", "Angular", "GraphQL", "AWS S3"],
    preview: "/projects/antik-preview.jpg",
    adminImages: [
      { src: "/projects/admin-rezervace.jpg", labelCs: "Správa rezervací", labelEn: "Reservation management" },
      { src: "/projects/admin-produkty.jpg",  labelCs: "Správa produktů",  labelEn: "Product management" },
      { src: "/projects/admin-detail.jpg",    labelCs: "Detail produktu",   labelEn: "Product detail" },
    ],
    internal: true,
    gradient: "from-amber-700 to-orange-900",
  },
  {
    name: "Tomáš Hušák Photography",
    url: "tomashusak-photography.com",
    href: "https://tomashusak-photography.com",
    descCs:
      "Profesionální fotografické portfolio s galeriemi, rezervačním systémem a optimalizací pro vyhledávače.",
    descEn:
      "Professional photography portfolio with galleries, booking system, and search engine optimisation.",
    tech: ["Next.js", "React"],
    preview: "/projects/tomas-preview.jpg",
    adminImages: [],
    internal: false,
    gradient: "from-slate-700 to-slate-900",
  },
  {
    name: "Silo Střednice",
    url: "silostrednice.cz",
    href: "https://silostrednice.cz",
    descCs:
      "Webová prezentace zemědělského podniku s přehledem služeb a kontaktními informacemi.",
    descEn:
      "Agricultural company website presenting services and contact information.",
    tech: ["Next.js"],
    preview: "/projects/silo-preview.jpg",
    adminImages: [],
    internal: false,
    gradient: "from-green-700 to-emerald-900",
  },
  {
    name: "Dnes. Zítra. Navždy.",
    url: "dneszitranavzdy.cz",
    href: "https://dneszitranavzdy.cz",
    descCs:
      "Produktový web digitálního svatebního alba: galerie, vzkázník a sdílení jedním odkazem, s ceníkem a nezávaznou objednávkou.",
    descEn:
      "Product website for a digital wedding album: gallery, guestbook and sharing via a single link, with pricing and an enquiry form.",
    tech: ["Next.js"],
    preview: "/projects/dneszitranavzdy-preview.jpg",
    adminImages: [],
    internal: false,
    gradient: "from-rose-700 to-pink-900",
  },
  {
    name: "ArtRegional",
    url: "artregional.com",
    href: "https://artregional.com",
    descCs:
      "Online galerie a e-shop s originálními uměleckými díly českých umělců: obrazy, sochy, porcelán a keramika, filtrování podle autora, kategorie a techniky, košík.",
    descEn:
      "Online gallery and e-shop with original artworks by Czech artists: paintings, sculptures, porcelain and ceramics, filtering by author, category and technique, shopping cart.",
    tech: ["Next.js", "React", "Material UI"],
    preview: "/projects/artregional-preview.jpg",
    adminImages: [],
    internal: false,
    gradient: "from-violet-700 to-purple-900",
  },
  {
    name: "Základní umělecká škola Štětí",
    url: "zus-steti.cz",
    href: "https://zus-steti.cz",
    descCs:
      "Web základní umělecké školy: hudební, literárně-dramatický, taneční a výtvarný obor, přihlášky, aktuality a galerie.",
    descEn:
      "Website of a primary art school: music, literary-drama, dance and visual arts departments, applications, news and gallery.",
    tech: ["Next.js"],
    preview: "/projects/zus-steti-preview.jpg",
    adminImages: [],
    internal: false,
    gradient: "from-sky-700 to-blue-900",
  },
];

export default function Portfolio({ t, locale }: PortfolioProps) {
  const items = projects(locale);
  const [lightbox, setLightbox] = useState<{
    images: { src: string; label: string }[];
    index: number;
  } | null>(null);

  function openLightbox(images: { src: string; label: string }[], index: number) {
    setLightbox({ images, index });
  }
  function prevImg(e: React.MouseEvent) {
    e.stopPropagation();
    setLightbox((lb) => lb && { ...lb, index: (lb.index - 1 + lb.images.length) % lb.images.length });
  }
  function nextImg(e: React.MouseEvent) {
    e.stopPropagation();
    setLightbox((lb) => lb && { ...lb, index: (lb.index + 1) % lb.images.length });
  }

  return (
    <section id="portfolio" className="py-24 bg-gray-50">
      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[200] bg-black/95 flex flex-col items-center justify-center"
          onClick={() => setLightbox(null)}
        >
          {/* Close */}
          <button
            className="absolute top-5 right-6 text-white/50 hover:text-white transition-colors"
            onClick={() => setLightbox(null)}
            aria-label="Zavřít"
          >
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Main area: arrows + image */}
          <div className="flex items-center gap-4 w-full px-4 sm:px-10" onClick={(e) => e.stopPropagation()}>
            {/* Prev arrow */}
            <button
              onClick={prevImg}
              className="flex-shrink-0 text-white/40 hover:text-white transition-colors"
              aria-label="Předchozí"
            >
              <svg className="w-9 h-9" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Image */}
            <div className="flex-1 min-w-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lightbox.images[lightbox.index].src}
                alt={lightbox.images[lightbox.index].label}
                className="w-full max-h-[70vh] object-contain rounded-lg shadow-2xl"
              />
            </div>

            {/* Next arrow */}
            <button
              onClick={nextImg}
              className="flex-shrink-0 text-white/40 hover:text-white transition-colors"
              aria-label="Další"
            >
              <svg className="w-9 h-9" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Caption + thumbnail strip */}
          <div className="mt-4 flex flex-col items-center gap-3" onClick={(e) => e.stopPropagation()}>
            <p className="text-white/50 text-sm">
              {lightbox.images[lightbox.index].label}
              <span className="ml-3 text-white/30">{lightbox.index + 1} / {lightbox.images.length}</span>
            </p>

            {lightbox.images.length > 1 && (
              <div className="flex gap-2">
                {lightbox.images.map((img, i) => (
                  <button
                    key={img.src}
                    onClick={() => setLightbox((lb) => lb && { ...lb, index: i })}
                    className={`w-16 h-10 rounded overflow-hidden border-2 transition-all ${
                      i === lightbox.index ? "border-white opacity-100" : "border-transparent opacity-40 hover:opacity-70"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img.src} alt={img.label} className="w-full h-full object-cover object-top" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-100 text-brand-700 text-sm font-semibold mb-4">
            {t.nav.portfolio}
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
            {t.portfolio.title}
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            {t.portfolio.subtitle}
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((project) => (
            <div
              key={project.name}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              {/* Main preview */}
              <div className="relative h-44 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.preview}
                  alt={project.name}
                  className="w-full h-full object-cover object-top"
                />
                {project.internal && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/55 text-white text-xs font-semibold backdrop-blur-sm">
                    {t.portfolio.internalBadge}
                  </span>
                )}
              </div>

              {/* Admin screenshots strip */}
              {project.adminImages.length > 0 && (
                <div className="px-4 pt-3 pb-0">
                  <p className="text-xs text-gray-400 font-medium mb-2">
                    {locale === "cs" ? "Administrace (kliknutím zvětšit)" : "Admin panel (click to enlarge)"}
                  </p>
                  <div className="flex gap-2">
                    {project.adminImages.map((img, idx) => (
                      <button
                        key={img.src}
                        onClick={() =>
                          openLightbox(
                            project.adminImages.map((i) => ({
                              src: i.src,
                              label: locale === "cs" ? i.labelCs : i.labelEn,
                            })),
                            idx,
                          )
                        }
                        className="flex-1 aspect-video rounded-lg overflow-hidden border border-gray-200 hover:border-brand-400 hover:shadow-md transition-all"
                        title={locale === "cs" ? img.labelCs : img.labelEn}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={img.src}
                          alt={locale === "cs" ? img.labelCs : img.labelEn}
                          className="w-full h-full object-cover object-top"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="text-base font-bold text-gray-900 leading-snug">
                    {project.name}
                  </h3>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0 text-xs font-medium text-brand-600 hover:text-brand-700 flex items-center gap-1"
                  >
                    {t.portfolio.visitSite}
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>

                <p className="text-xs text-gray-400 mb-2">{project.url}</p>
                <p className="text-sm text-gray-500 leading-relaxed mb-4 flex-1">
                  {locale === "cs" ? project.descCs : project.descEn}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* More projects card */}
          <div className="bg-gradient-to-br from-brand-600 to-brand-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between min-h-[280px]">
            <div>
              <div className="text-4xl font-black text-white/20 mb-4">+</div>
              <h3 className="text-xl font-bold text-white mb-3">
                {t.portfolio.moreTitle}
              </h3>
              <p className="text-brand-200 text-sm leading-relaxed">
                {t.portfolio.moreDesc}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {(locale === "cs"
                ? ["Průmysl", "Retail", "Vzdělávání", "Zemědělství", "Pohostinství", "Finance"]
                : ["Manufacturing", "Retail", "Education", "Agriculture", "Hospitality", "Finance"]
              ).map((industry) => (
                <span
                  key={industry}
                  className="px-2.5 py-1 rounded-full bg-white/15 text-white text-xs font-medium"
                >
                  {industry}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

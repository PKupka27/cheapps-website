import type { Metadata } from "next";
import styles from "./geo-aeo-optimalizace.module.css";

/**
 * NÁVRH: dokud je DRAFT = true, stránka má noindex, v titulku "| NÁVRH" a nahoře žlutý pruh
 * a žlutý blok "DOPLNIT". Před ostrým nasazením přepnout na false (viz checklist v popisu MR).
 * Stránka NENÍ v sitemap.ts ani v Navbaru, dokud se to neudělá ručně.
 *
 * Poznámky k zapojení do webu (stejně jako src/app/ai/page.tsx):
 * - Root layout (src/app/layout.tsx) nevkládá Navbar ani Footer, stránka si drží vlastní hlavičku a patičku.
 * - Stránka je jen česky (bez přepínače ?lang=); wrapper má lang="cs".
 * - Middleware (src/middleware.ts) stránku nepřesměrovává, jen nastaví cookie "locale".
 */
const DRAFT = false;

const SITE_URL = "https://cheapps.cz";
const SLUG = "geo-aeo-optimalizace";
const CANONICAL = `${SITE_URL}/sluzby/${SLUG}`;
const NAME = "GEO a AEO optimalizace: ať vás AI cituje";
const TITLE = "GEO a AEO optimalizace pro AI vyhledávání | CheapApps";
const DESCRIPTION = "Připravíme váš web na AI odpovědi (Google AI Overviews, ChatGPT, Perplexity): strukturovaná data, llms.txt, FAQ a srozumitelný obsah. Mělnicko, Praha.";
const H1 = "GEO a AEO optimalizace: ať vás AI cituje";
const EYEBROW = "Optimalizace pro AI vyhledávání";
const ANSWER = "GEO (Generative Engine Optimization) a AEO (Answer Engine Optimization) připraví váš obsah na generativní vyhledávání, jako jsou Google AI Overviews, ChatGPT nebo Perplexity. Klasické SEO cílí na pozici ve výsledcích, GEO a AEO na to, aby AI citovala váš web jako relevantní odpověď. Konkrétní pozice ani citace nelze slíbit, proto nic neslibujeme.";
const SERVICE_TYPE = "Optimalizace webu pro vyhledávače a AI odpovědi (SEO, GEO, AEO)";
const SERVICE_DESCRIPTION = "Optimalizace obsahu webu pro generativní vyhledávání a AI odpovědi (GEO, AEO): strukturovaná data, soubor llms.txt, FAQ a srozumitelný obsah.";
const DELIVER_TITLE = "Co dodáváme";
const AUDIENCE_TITLE = "Pro koho to je";
const EXTRA_KIND: "portfolio" | "portfolio_seo" | "ai_prices" | "workshop" | "none" = "portfolio_seo";

const PRICE_NOTE = "Cena podle toho, jak je váš web postavený: na dotaz, posouzení a nezávazná kalkulace zdarma. Nejsem plátce DPH.";

const EMAIL = "info@cheapps.cz";
const PHONE_DISPLAY = "+420 732 579 117";
const PHONE_TEL = "+420732579117";
const CTA_SUBJECT = "Poptávka: GEO/AEO optimalizace";
const CTA_TEXT = "Napište adresu svého webu a čeho chcete dosáhnout, nebo zavolejte.";
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent(CTA_SUBJECT)}`;

const AREA_SERVED = ["Mělnicko", "Štětí", "Roudnice nad Labem", "Praha"];

type Deliver = { title: string; text: string; price: string | null };
const DELIVER: Deliver[] = [
  {
    "title": "Strukturovaná data (JSON-LD)",
    "text": "Strojově čitelný popis firmy, služeb, často kladených otázek a navigace (např. Organization, LocalBusiness, Service, FAQPage, BreadcrumbList).",
    "price": null
  },
  {
    "title": "Soubor llms.txt",
    "text": "Stručný textový popis firmy, služeb, kontaktů a důležitých stránek webu pro AI nástroje, uložený v kořeni webu.",
    "price": null
  },
  {
    "title": "Obsah, který odpovídá na dotazy",
    "text": "Stránky s krátkou přímou odpovědí na začátku, jasnými nadpisy a sekcí častých otázek.",
    "price": null
  },
  {
    "title": "Technický základ",
    "text": "Rychlý moderní web (např. v Next.js), sitemap, canonical a hreflang u jazykových verzí, správné robots a metadata.",
    "price": null
  }
];

type Item = { title: string; text: string };
const AUDIENCE: Item[] = [
  {
    "title": "Firmy, které chtějí být vidět",
    "text": "Ve výsledcích vyhledávání i v odpovědích, které generuje AI."
  },
  {
    "title": "Lokální podnikatelé",
    "text": "Firmy z Mělnicka, Štětí, Roudnice nad Labem a Prahy, které chtějí, aby je bylo možné najít podle služby a lokality."
  },
  {
    "title": "Majitelé stávajících webů",
    "text": "Když máte web, ale nevíte, jak vypadá z pohledu vyhledávačů a AI."
  }
];
const STEPS: Item[] = [
  {
    "title": "Úvodní konzultace",
    "text": "Probereme, co potřebujete, a domluvíme rozsah. Přesný harmonogram řešíme hned na úvodní konzultaci a přizpůsobíme ho vašim potřebám."
  },
  {
    "title": "Nezávazná kalkulace",
    "text": "Připravíme nezávaznou kalkulaci zdarma, ať víte, na čem jste, než se rozhodnete."
  },
  {
    "title": "Audit webu",
    "text": "Zkontrolujeme metadata, strukturovaná data, indexaci a to, jak stránky odpovídají na typické dotazy."
  },
  {
    "title": "Návrh úprav",
    "text": "Navrhneme konkrétní změny v obsahu a technickém základu."
  },
  {
    "title": "Provedení úprav",
    "text": "Úpravy zapracujeme na webu a ověříme je nástroji pro vyhledávače."
  }
];

type Faq = { q: string; a: string };
const FAQ: Faq[] = [
  {
    "q": "Co je GEO a AEO optimalizace a proč ji potřebuji?",
    "a": "GEO (Generative Engine Optimization) a AEO (Answer Engine Optimization) jsou moderní metody optimalizace pro AI vyhledávače jako Google AI Overviews, ChatGPT nebo Perplexity. Zatímco klasické SEO cílí na pozici ve výsledcích vyhledávání, GEO/AEO zajišťuje, aby váš web AI citovalo jako autoritativní odpověď na dotaz uživatele."
  },
  {
    "q": "Můžete zaručit, že mě bude AI citovat?",
    "a": "Ne. Nikdo seriózně nemůže zaručit konkrétní pozici ani citaci. Připravíme obsah a technický základ tak, aby měl váš web co nejlepší předpoklady."
  },
  {
    "q": "Co je soubor llms.txt?",
    "a": "Textový soubor v kořeni webu (adresa /llms.txt), který stručně popisuje firmu, služby, kontakty a důležité stránky. Je to doplněk, ne záruka citací."
  },
  {
    "q": "Co jsou strukturovaná data?",
    "a": "Značení JSON-LD (schema.org), které strojově čitelně popisuje firmu, služby, otázky a odpovědi nebo navigaci stránky."
  },
  {
    "q": "Je GEO a AEO náhrada klasického SEO?",
    "a": "Ne, je to jeho doplněk. Základ (rychlý web, srozumitelný obsah, správná metadata) pomáhá klasickému vyhledávání i AI odpovědím."
  },
  {
    "q": "Kolik optimalizace stojí?",
    "a": "Záleží na tom, jak je váš web postavený (např. WordPress, vlastní kód, e-shop) a jak je rozsáhlý. Cena je proto na dotaz: web nejdřív posoudím a nezávaznou kalkulaci připravím zdarma. Nejsem plátce DPH."
  }
];

// Co musí Petr doplnit nebo schválit před zveřejněním (zobrazí se jen v DRAFT režimu).
const TODOS: string[] = [
  "Vlastní měřitelné výsledky nebo případová studie (zatím nic nepublikujeme)."
];

// Ceny schválené Petrem (použito jen na stránce AI pro firmy).
type OfferPrice = { name: string; price?: number; min?: number; max?: number };
const OFFERS: OfferPrice[] = [];

// Reference přesně tak, jak už jsou na úvodní stránce (src/components/Portfolio.tsx).
const PROJECTS = [
  {
    name: "Antik Spomysl",
    url: "antik-spomysl.cz",
    href: "https://antik-spomysl.cz",
    desc: "Komplexní platforma pro správu starožitností: e-shop, rezervační systém, zákaznická databáze a admin rozhraní s pokročilou správou produktů, objednávek a fotek.",
    tech: ["Spring Boot", "MongoDB", "Angular", "GraphQL", "AWS S3"],
  },
  {
    name: "Tomáš Hušák Photography",
    url: "tomashusak-photography.com",
    href: "https://tomashusak-photography.com",
    desc: "Profesionální fotografické portfolio s galeriemi, rezervačním systémem a optimalizací pro vyhledávače.",
    tech: ["Next.js", "React"],
  },
  {
    name: "Silo Střednice",
    url: "silostrednice.cz",
    href: "https://silostrednice.cz",
    desc: "Webová prezentace zemědělského podniku s přehledem služeb a kontaktními informacemi.",
    tech: ["Next.js"],
  },
];

export const metadata: Metadata = {
  title: DRAFT ? `${TITLE} | NÁVRH` : TITLE,
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  robots: DRAFT ? { index: false, follow: true } : { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "cs_CZ",
    url: CANONICAL,
    siteName: "CheapApps",
    title: TITLE,
    description: DESCRIPTION,
  },
};

function formatCzk(n: number): string {
  return n.toLocaleString("cs-CZ").replace(/\u00a0/g, " ");
}

// JSON-LD bez "<", aby se nedal předčasně ukončit <script>.
function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function buildSchemas() {
  const provider = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "CheapApps",
    url: SITE_URL,
  };

  const service: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${CANONICAL}#service`,
    name: NAME,
    serviceType: SERVICE_TYPE,
    description: SERVICE_DESCRIPTION,
    url: CANONICAL,
    inLanguage: "cs",
    provider,
    areaServed: AREA_SERVED.map((name) => ({
      "@type": name === "Mělnicko" ? "AdministrativeArea" : "City",
      name,
    })),
  };

  if (OFFERS.length > 0) {
    service.hasOfferCatalog = {
      "@type": "OfferCatalog",
      name: NAME,
      itemListElement: OFFERS.map((o) => ({
        "@type": "Offer",
        priceCurrency: "CZK",
        itemOffered: { "@type": "Service", name: o.name },
        ...(o.price !== undefined
          ? { price: o.price }
          : {
              priceSpecification: {
                "@type": "PriceSpecification",
                priceCurrency: "CZK",
                minPrice: o.min,
                maxPrice: o.max,
              },
            }),
      })),
    };
  }

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "CheapApps", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Služby", item: `${SITE_URL}/#services` },
      { "@type": "ListItem", position: 3, name: NAME, item: CANONICAL },
    ],
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return [service, breadcrumbs, faq];
}

export default function ServicePage() {
  const schemas = buildSchemas();

  return (
    <div lang="cs" className={styles.page}>
      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(s) }}
        />
      ))}

      {DRAFT && (
        <div className={styles.draftBanner}>
          NÁVRH stránky – neveřejné. Žlutě označená místa (<span className={styles.todo}>DOPLNIT</span>) musí Petr doplnit nebo schválit před zveřejněním.
        </div>
      )}

      <header className={styles.top}>
        <div className={styles.wrap}>
          <a className={styles.brand} href="/">CheapApps <span>·</span> služby</a>
          <nav>
            <a href="#dodavame">Co dodáváme</a>
            <a href="#pro-koho">Pro koho</a>
            <a href="#spoluprace">Spolupráce</a>
            <a href="#faq">FAQ</a>
            <a href="#kontakt">Kontakt</a>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className={styles.hero}>
          <div className={styles.wrap}>
            <div role="navigation" aria-label="Drobečková navigace" className={styles.crumbs}>
              <a href="/">CheapApps</a> › <a href="/#services">Služby</a> › {NAME}
            </div>
            <span className={styles.eyebrow}>{EYEBROW}</span>
            <h1>{H1}</h1>
            <p className={styles.answer}>
              <strong>Stručně: </strong>
              {ANSWER}
            </p>
            <div className={styles.btns}>
              <a className={`${styles.btn} ${styles.primary}`} href={MAILTO}>Napsat na {EMAIL}</a>
              <a className={`${styles.btn} ${styles.ghost}`} href={`tel:${PHONE_TEL}`}>Zavolat {PHONE_DISPLAY}</a>
            </div>
            <p className={styles.small} style={{ fontSize: ".92rem", color: "var(--muted)" }}>
              Mělnicko, Štětí, Roudnice nad Labem, Praha i vzdáleně po celé ČR · Nejsem plátce DPH
            </p>
          </div>
        </section>

        {/* CO DODÁVÁME */}
        <section id="dodavame">
          <div className={styles.wrap}>
            <span className={styles.eyebrow}>Rozsah</span>
            <h2>{DELIVER_TITLE}</h2>
            <div className={`${styles.grid} ${styles.g3}`}>
              {DELIVER.map((d) => (
                <div className={styles.card} key={d.title}>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                  {d.price && <div className={styles.priceTag}>{d.price}</div>}
                </div>
              ))}
            </div>

            <p className={styles.note}>{PRICE_NOTE}</p>
          </div>
        </section>

        {/* PRO KOHO */}
        <section className={styles.alt} id="pro-koho">
          <div className={styles.wrap}>
            <span className={styles.eyebrow}>Pro koho</span>
            <h2>{AUDIENCE_TITLE}</h2>
            <div className={`${styles.grid} ${styles.g3}`}>
              {AUDIENCE.map((a) => (
                <div className={styles.card} key={a.title}>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SPOLUPRÁCE */}
        <section id="spoluprace">
          <div className={styles.wrap}>
            <span className={styles.eyebrow}>Spolupráce</span>
            <h2>Jak spolupráce probíhá</h2>
            <ol className={styles.steps}>
              {STEPS.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
            <p className={styles.note}>Postup se vždy přizpůsobí zakázce, přesný rozsah a harmonogram domluvíme na úvodní konzultaci.</p>
          </div>
        </section>

        {/* ODKAZ NA WORKSHOP /ai */}
        {EXTRA_KIND === "workshop" && (
          <section className={styles.alt} id="workshop">
            <div className={styles.wrap}>
              <span className={styles.eyebrow}>Workshop pro firmy a školy</span>
              <h2>AI do práce: půldenní workshop</h2>
              <p className={styles.lead}>
                Praktický workshop AI v každodenní práci pro malé firmy a školy na Mělnicku. Za půl dne, na vašich vlastních úkolech.
              </p>
              <p>
                <a className={`${styles.btn} ${styles.primary}`} href="/ai">Více o workshopu AI do práce</a>
              </p>
              <p className={styles.note}>Program, ceny a podmínky workshopu jsou na stránce workshopu.</p>
            </div>
          </section>
        )}

        {/* REFERENCE */}
        {(EXTRA_KIND === "portfolio" || EXTRA_KIND === "portfolio_seo") && (
          <section className={styles.alt} id="reference">
            <div className={styles.wrap}>
              <span className={styles.eyebrow}>Reference</span>
              <h2>{EXTRA_KIND === "portfolio" ? "Realizované projekty" : "Web s optimalizací pro vyhledávače"}</h2>
              <div className={`${styles.grid} ${EXTRA_KIND === "portfolio" ? styles.g3 : styles.g2}`}>
                {PROJECTS.filter((p) => EXTRA_KIND === "portfolio" || p.name === "Tomáš Hušák Photography").map((p) => (
                  <div className={styles.card} key={p.name}>
                    <h3>{p.name}</h3>
                    <p>{p.desc}</p>
                    <p className={styles.refLink}>
                      <a href={p.href} target="_blank" rel="noopener noreferrer">{p.url}</a>
                    </p>
                    <div className={styles.techRow}>
                      {p.tech.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <p className={styles.note}>Projekty jsou uvedeny tak, jak jsou prezentovány na úvodní stránce cheapps.cz.</p>
            </div>
          </section>
        )}

        {/* DOPLNIT (jen v návrhu) */}
        {DRAFT && (
          <section>
            <div className={styles.wrap}>
              <div className={styles.todoBlock}>
                <p style={{ marginTop: 0 }}><strong>DOPLNIT před zveřejněním (tento blok zmizí s DRAFT = false):</strong></p>
                <ul style={{ margin: 0, paddingLeft: "20px" }}>
                  {TODOS.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* FAQ */}
        <section id="faq">
          <div className={styles.wrap}>
            <span className={styles.eyebrow}>Časté otázky</span>
            <h2>FAQ</h2>
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* KONTAKT */}
        <section className={styles.alt} id="kontakt">
          <div className={styles.wrap}>
            <div className={styles.ctaBox}>
              <span className={styles.eyebrow} style={{ color: "#c7d2fe" }}>Kontakt</span>
              <h2>Domluvme se</h2>
              <p>{CTA_TEXT}</p>
              <div className={styles.btns}>
                <a className={`${styles.btn} ${styles.primary}`} href={MAILTO}>{EMAIL}</a>
                <a className={`${styles.btn} ${styles.ghost}`} href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
              </div>
              <p style={{ marginBottom: 0, fontSize: ".92rem" }}>Odpovídáme do 24 hodin.</p>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className={styles.wrap}>
          <p className={styles.footLinks}>
            <strong style={{ color: "#fff" }}>CheapApps</strong> · <a href="/">Úvodní stránka</a> · <a href="/#services">Služby</a> · <a href="/#contact">Kontakt</a>
          </p>
          <p>Provozovatel: Petr Kupka · IČO: 17989027 · Sídlo: Družstevní 523, 411 08 Štětí · Nejsem plátce DPH · <a href={`mailto:${EMAIL}`}>{EMAIL}</a> · <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a></p>
          <p>Štětí, Mělník, Roudnice nad Labem, Praha</p>
        </div>
      </footer>
    </div>
  );
}

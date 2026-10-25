import type { Metadata } from "next";
import styles from "./ai-pro-firmy.module.css";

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
const DRAFT = true;

const SITE_URL = "https://cheapps.cz";
const SLUG = "ai-pro-firmy";
const CANONICAL = `${SITE_URL}/sluzby/${SLUG}`;
const NAME = "AI pro firmy: audit, automatizace a chatboti";
const TITLE = "AI pro firmy: chatboti, automatizace, AI audit | CheapApps";
const DESCRIPTION = "Integrace AI do firem: AI audit 4 900 Kč, automatizace procesu 8 000–20 000 Kč, chatbot nad vašimi podklady 15 000–30 000 Kč. Mělnicko, Praha i online.";
const H1 = "AI pro firmy: audit, automatizace a chatboti";
const EYEBROW = "Integrace AI do firem";
const ANSWER = "Pomůžeme zjistit, kde vám AI ušetří čas, a pak to postavíme. AI audit stojí 4 900 Kč, automatizace jednoho procesu 8 000–20 000 Kč a chatbot nad vašimi podklady 15 000–30 000 Kč. Integrujeme hotová AI řešení (ChatGPT API, Google Gemini, Mistral), na přání i vlastní modely.";
const SERVICE_TYPE = "Integrace AI do firem a firemních procesů";
const SERVICE_DESCRIPTION = "Integrace AI do firem: AI audit, automatizace procesů a chatboti nad firemními podklady. Hotová AI řešení (ChatGPT API, Google Gemini, Mistral) i vlastní modely.";
const DELIVER_TITLE = "Co dodáváme";
const AUDIENCE_TITLE = "Pro koho to je";
const EXTRA_KIND: "portfolio" | "portfolio_seo" | "ai_prices" | "workshop" | "none" = "ai_prices";

const EMAIL = "info@cheapps.cz";
const PHONE_DISPLAY = "+420 732 579 117";
const PHONE_TEL = "+420732579117";
const CTA_SUBJECT = "Poptávka: AI pro firmu";
const CTA_TEXT = "Napište, čemu se věnujete a co vás zdržuje, nebo zavolejte. Domluvíme se, jestli začít AI auditem.";
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent(CTA_SUBJECT)}`;

const AREA_SERVED = ["Mělnicko", "Štětí", "Roudnice nad Labem", "Praha"];

type Deliver = { title: string; text: string; price: string | null };
const DELIVER: Deliver[] = [
  {
    "title": "AI audit / mapa příležitostí",
    "text": "2–3 hodiny s vedením firmy, rozbor 3–5 procesů, doporučení a odhad, kolik času by se dalo ušetřit. Při následné implementaci audit odečtu z ceny.",
    "price": "4 900 Kč"
  },
  {
    "title": "Automatizace jednoho procesu",
    "text": "Například třídění poptávek z webu do tabulky s návrhem odpovědi, ranní souhrn e-mailů nebo zpracování faktur a PDF. Jednorázově, provoz nástrojů účtuji zvlášť a předem ho vyčíslím.",
    "price": "8 000–20 000 Kč"
  },
  {
    "title": "Chatbot nad vašimi podklady",
    "text": "Asistent, který odpovídá z vašeho ceníku, FAQ a dokumentů, na webu nebo interně, s předáním na člověka. Plus provoz, vždy předem vyčíslený.",
    "price": "15 000–30 000 Kč"
  },
  {
    "title": "AI do stávající aplikace",
    "text": "Přidáme inteligenci do vašich aplikací: chatboti, automatizace, analýza dat, doporučovací systémy i vlastní AI modely.",
    "price": null
  }
];

type Item = { title: string; text: string };
const AUDIENCE: Item[] = [
  {
    "title": "Firmy s opakujícími se činnostmi",
    "text": "Tam, kde se každý den opakuje stejná práce s e-maily, poptávkami, dokumenty nebo tabulkami."
  },
  {
    "title": "Firmy s vlastní aplikací nebo procesem",
    "text": "Když chcete AI zapojit do stávající aplikace nebo firemního procesu. Vše přizpůsobíme vašemu systému a rozpočtu."
  },
  {
    "title": "Ti, kdo nevědí, kde začít",
    "text": "Slyšíte, že AI ušetří čas, ale nevíte kde. Začněte AI auditem."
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
    "title": "AI audit (volitelně)",
    "text": "Rozbor vašich procesů, doporučení a odhad úspory času. Při následné implementaci se jeho cena odečte."
  },
  {
    "title": "Návrh a realizace",
    "text": "Vybereme proces nebo podklady, ze kterých má AI vycházet, a řešení postavíme a nasadíme."
  },
  {
    "title": "Provoz",
    "text": "Provoz nástrojů se účtuje zvlášť a vždy ho předem vyčíslím."
  }
];

type Faq = { q: string; a: string };
const FAQ: Faq[] = [
  {
    "q": "Pomůžete nám integrovat AI do stávající aplikace nebo firemního procesu?",
    "a": "Ano. Integrujeme hotová AI řešení (ChatGPT API, Google Gemini, Mistral) i vyvíjíme vlastní modely. Typické případy zahrnují chatboty pro zákaznickou podporu, automatizaci opakujících se úkolů, analýzu dat nebo doporučovací systémy. Vše přizpůsobíme vašemu systému a rozpočtu."
  },
  {
    "q": "Kolik stojí AI audit, automatizace a chatbot?",
    "a": "AI audit stojí 4 900 Kč a při následné implementaci se odečte z ceny. Automatizace jednoho procesu vychází na 8 000–20 000 Kč, chatbot nad vašimi podklady na 15 000–30 000 Kč. Nejsem plátce DPH."
  },
  {
    "q": "Co je AI audit?",
    "a": "Zhruba 2–3 hodiny práce s vedením firmy: rozbor 3–5 procesů, doporučení, co zautomatizovat, a odhad, kolik času by se dalo ušetřit."
  },
  {
    "q": "Platí se za provoz nástrojů zvlášť?",
    "a": "Ano. Ceny automatizace a chatbotu jsou jednorázové za zhotovení. Provoz nástrojů účtuji zvlášť a vždy ho předem vyčíslím."
  },
  {
    "q": "Co všechno může chatbot umět?",
    "a": "Chatbot odpovídá z vašeho ceníku, FAQ a dokumentů, na webu nebo interně, a umí předat konverzaci člověku. Typicky jde o chatboty pro zákaznickou podporu."
  },
  {
    "q": "Kde pracujete?",
    "a": "Pracujeme osobně v okolí Mělníka, Štětí a Roudnice nad Labem, v Praze i vzdáleně po celé ČR."
  }
];

// Co musí Petr doplnit nebo schválit před zveřejněním (zobrazí se jen v DRAFT režimu).
const TODOS: string[] = [
  "Reference z AI projektů (zatím žádné veřejné) a případně ukázka řešení.",
  "Jak nakládáme s citlivými daty firmy (zpracování osobních údajů, kde data běží). Zatím nic neslibujeme."
];

// Ceny schválené Petrem (použito jen na stránce AI pro firmy).
type OfferPrice = { name: string; price?: number; min?: number; max?: number };
const OFFERS: OfferPrice[] = [
  {
    "name": "AI audit / mapa příležitostí",
    "price": 4900
  },
  {
    "name": "Automatizace jednoho procesu",
    "min": 8000,
    "max": 20000
  },
  {
    "name": "Chatbot nad vašimi podklady",
    "min": 15000,
    "max": 30000
  }
];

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

            {EXTRA_KIND === "ai_prices" && (
              <p className={styles.note}>
                Nejsem plátce DPH. Provoz nástrojů účtuji zvlášť a vždy ho předem vyčíslím.
              </p>
            )}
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
          <p>Mělník, Štětí, Roudnice nad Labem, Praha</p>
        </div>
      </footer>
    </div>
  );
}

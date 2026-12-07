import type { Metadata } from "next";
import styles from "./ochrana-osobnich-udaju.module.css";

/**
 * NÁVRH: dokud je DRAFT = true, stránka má noindex, v titulku "| NÁVRH" a nahoře žlutý pruh.
 * Text zásad musí před zveřejněním schválit Petr Kupka. Po schválení přepnout na false,
 * přidat URL do src/app/sitemap.ts, odkaz do Footer.tsx (t.footer.privacy) a do public/llms.txt.
 * Do té doby stránka NENÍ v sitemap.ts ani ve Footeru a nikde se na ni neodkazuje.
 */
const DRAFT = true;

const SITE_URL = "https://cheapps.cz";
const CANONICAL = `${SITE_URL}/ochrana-osobnich-udaju`;
const TITLE = "Zásady ochrany osobních údajů | CheapApps";
const DESCRIPTION =
  "Jak CheapApps (Petr Kupka) zpracovává osobní údaje z kontaktního formuláře a e-mailu, jak používá cookies a jak pracuje s daty v AI projektech.";

const EMAIL = "info@cheapps.cz";
const PHONE_DISPLAY = "+420 732 579 117";
const PHONE_TEL = "+420732579117";
const UPDATED = "7. 12. 2026";

export const metadata: Metadata = {
  title: DRAFT ? `${TITLE} | NÁVRH` : TITLE,
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  robots: DRAFT ? { index: false, follow: false } : { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <div lang="cs" className={styles.page}>
      {DRAFT && (
        <div className={styles.draftBanner}>
          NÁVRH stránky – neveřejné. Text zásad musí před zveřejněním <span className={styles.todo}>schválit Petr Kupka</span>.
        </div>
      )}

      <header className={styles.top}>
        <div className={styles.wrap}>
          <a className={styles.brand} href="/">CheapApps <span>·</span> ochrana údajů</a>
          <nav>
            <a href="#spravce">Správce</a>
            <a href="#udaje">Jaké údaje</a>
            <a href="#ai">Data v AI projektech</a>
            <a href="#prava">Vaše práva</a>
          </nav>
        </div>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={styles.wrap}>
            <div role="navigation" aria-label="Drobečková navigace" className={styles.crumbs}>
              <a href="/">CheapApps</a> › Ochrana osobních údajů
            </div>
            <h1>Zásady ochrany osobních údajů</h1>
            <p className={styles.answer}>
              <strong>Stručně: </strong>
              Osobní údaje používám jen k tomu, abych odpověděl na váš dotaz a případně splnil zakázku. Web nepoužívá analytické ani marketingové cookies. Citlivá a osobní data ve vašich projektech neposílám do veřejných AI nástrojů bez vašeho souhlasu.
            </p>
            <p className={styles.small} style={{ fontSize: ".92rem", color: "var(--muted)" }}>Poslední aktualizace: {UPDATED}</p>
          </div>
        </section>

        {DRAFT && (
          <section>
            <div className={styles.wrap}>
              <div className={styles.todoBlock}>
                <p style={{ marginTop: 0 }}><strong>K SCHVÁLENÍ před zveřejněním (tento blok zmizí s DRAFT = false):</strong></p>
                <ul style={{ marginBottom: 0 }}>
                  <li>Doby uchování údajů (níže: 3 roky u nezrealizované poptávky, 10 let u dokladů).</li>
                  <li>Výčet zpracovatelů (AWS Amplify, Resend) a e-mailu. Ověřit, že odpovídá skutečnosti.</li>
                  <li>Sekce „Jak pracuji s daty v AI projektech“: potvrdit závazky (enterprise verze bez trénování, NDA na vyžádání, mazání dat po projektu).</li>
                  <li>Případně nechat zkontrolovat právníkem.</li>
                </ul>
              </div>
            </div>
          </section>
        )}

        <section id="spravce">
          <div className={styles.wrap}>
            <h2>Kdo je správce údajů</h2>
            <p>
              Správcem osobních údajů je <strong>CheapApps – Petr Kupka</strong>, IČO 17989027, se sídlem Družstevní 523, 411 08 Štětí. Nejsem plátce DPH. Kontakt: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>, <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>.
            </p>
            <p>Zpracování se řídí nařízením (EU) 2016/679 (GDPR) a zákonem č. 110/2019 Sb., o zpracování osobních údajů.</p>
          </div>
        </section>

        <section className={styles.alt} id="udaje">
          <div className={styles.wrap}>
            <h2>Jaké údaje zpracovávám a proč</h2>
            <div className={`${styles.grid} ${styles.g2}`}>
              <div className={styles.card}>
                <h3>Kontaktní formulář a e-mail</h3>
                <p>Jméno, e-mail, předmět a text zprávy, případně telefon a název organizace. Používám je k odpovědi na váš dotaz a k přípravě nabídky.</p>
                <p className={styles.note}>Právní základ: provedení opatření před uzavřením smlouvy na vaši žádost a oprávněný zájem na komunikaci s vámi (čl. 6 odst. 1 písm. b) a f) GDPR).</p>
                <p className={styles.note}>Uchování: po dobu komunikace a poté nejdéle 3 roky od poslední komunikace, pokud nedojde k uzavření smlouvy.</p>
              </div>
              <div className={styles.card}>
                <h3>Zakázky a fakturace</h3>
                <p>Identifikační a kontaktní údaje objednatele, údaje potřebné pro fakturaci a plnění zakázky.</p>
                <p className={styles.note}>Právní základ: plnění smlouvy a zákonná povinnost (čl. 6 odst. 1 písm. b) a c) GDPR).</p>
                <p className={styles.note}>Uchování: účetní doklady po dobu stanovenou zákonem (obvykle 10 let).</p>
              </div>
            </div>
            <p>
              Údaje nepoužívám k marketingu, neprodávám je a nepředávám dál s výjimkou zpracovatelů uvedených níže. Neprovádím automatizované rozhodování ani profilování.
            </p>
          </div>
        </section>

        <section id="zpracovatele">
          <div className={styles.wrap}>
            <h2>Komu údaje předávám</h2>
            <ul>
              <li><strong>Amazon Web Services (AWS Amplify)</strong>: hosting webu. Při návštěvě webu se v provozních záznamech serveru ukládají technické údaje (např. IP adresa, čas a adresa požadavku) nutné pro provoz a bezpečnost.</li>
              <li><strong>Resend</strong>: odeslání e-mailu s vaší zprávou z kontaktního formuláře na info@cheapps.cz.</li>
              <li><strong>Poskytovatel e-mailu</strong>, přes kterého si s vámi píšu.</li>
            </ul>
            <p>
              Někteří zpracovatelé mohou údaje zpracovávat i mimo EU. Děje se tak na základě standardních smluvních doložek nebo rozhodnutí Evropské komise o odpovídající ochraně.
            </p>
            <p>
              Formulář na stránce <a href="/ai">AI do práce</a> pouze otevře váš e-mailový program s připravenou zprávou. Údaje se odešlou až tím, že zprávu sami odešlete.
            </p>
          </div>
        </section>

        <section className={styles.alt} id="cookies">
          <div className={styles.wrap}>
            <h2>Cookies</h2>
            <p>
              Web používá jediné funkční cookie <strong>locale</strong> (uložení zvoleného jazyka, platnost 1 rok). Nepoužívám analytické, reklamní ani marketingové cookies, žádné měřicí skripty ani sociální pluginy, proto se k nim nevyžaduje souhlas.
            </p>
          </div>
        </section>

        <section id="ai">
          <div className={styles.wrap}>
            <h2>Jak pracuji s daty v AI projektech</h2>
            <p>
              Při integraci AI, automatizacích, chatbotech i na workshopech platí tato pravidla:
            </p>
            <ul>
              <li><strong>Citlivá a osobní data neposílám do veřejných AI nástrojů bez vašeho souhlasu.</strong> Bez výslovné dohody s nimi do běžných (spotřebitelských) verzí ChatGPT, Gemini a podobných služeb nepracuji.</li>
              <li><strong>Používám firemní (enterprise/API) verze</strong> AI služeb, u kterých poskytovatel data klientů netrénuje na vašich datech, a nastavení ověřuji.</li>
              <li><strong>Anonymizace a minimalizace:</strong> kde je to možné, pracuji s anonymizovanými nebo vzorovými daty a do AI posílám jen to, co je nezbytné.</li>
              <li><strong>NDA a zpracovatelská smlouva na vyžádání.</strong> Pokud v projektu zpracovávám osobní údaje vašich zákazníků, uzavřeme zpracovatelskou smlouvu dle čl. 28 GDPR.</li>
              <li><strong>Mazání po projektu:</strong> data a podklady od vás po dokončení projektu smažu (a na požádání to potvrdím), pokud se nedohodneme jinak nebo mi zákon neukládá povinnost je uchovat.</li>
              <li><strong>Na workshopech</strong> doporučuji nevkládat citlivé údaje. Ukážu, jak úkoly zadat bez nich.</li>
            </ul>
            <p className={styles.note}>
              Výstupy AI vždy kontroluji člověk. Konkrétní podmínky pro váš projekt (kde data běží, kdo k nim má přístup, jak dlouho se uchovávají) potvrdím předem písemně.
            </p>
          </div>
        </section>

        <section className={styles.alt} id="prava">
          <div className={styles.wrap}>
            <h2>Vaše práva</h2>
            <p>Máte právo na přístup k údajům, jejich opravu nebo výmaz, omezení zpracování, přenositelnost a právo vznést námitku proti zpracování z důvodu oprávněného zájmu. Stačí napsat na <a href={`mailto:${EMAIL}`}>{EMAIL}</a>, odpovím do 30 dnů.</p>
            <p>Pokud se domníváte, že s údaji nakládám v rozporu s právem, můžete podat stížnost u Úřadu pro ochranu osobních údajů (<a href="https://uoou.gov.cz" rel="noopener noreferrer">uoou.gov.cz</a>).</p>
          </div>
        </section>
      </main>

      <footer>
        <div className={styles.wrap}>
          <p className={styles.footLinks}>
            <strong style={{ color: "#fff" }}>CheapApps</strong> · <a href="/">Úvodní stránka</a> · <a href="/#services">Služby</a> · <a href="/#contact">Kontakt</a>
          </p>
          <p>Provozovatel: Petr Kupka · IČO: 17989027 · Sídlo: Družstevní 523, 411 08 Štětí · Nejsem plátce DPH · <a href={`mailto:${EMAIL}`}>{EMAIL}</a> · <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a></p>
        </div>
      </footer>
    </div>
  );
}

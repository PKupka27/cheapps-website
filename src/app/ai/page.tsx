import type { Metadata } from "next";
import styles from "./ai.module.css";

/**
 * NÁVRH: dokud je DRAFT = true, stránka má noindex, v titulku "| NÁVRH" a nahoře žlutý pruh.
 * Před ostrým nasazením přepnout na false (a doplnit všechna místa označená DOPLNIT).
 */
const DRAFT = true;

const SITE_URL = "https://cheapps.cz";
const CANONICAL = `${SITE_URL}/ai`;

// Formulář je zatím nefunkční: jen otevře e-mailového klienta (mailto).
const MAILTO_FORM =
  "mailto:info@cheapps.cz?subject=" +
  encodeURIComponent("Poptávka workshopu AI do práce");

/*
 * Poznámky k zapojení do webu:
 * - Root layout (src/app/layout.tsx) nevkládá Navbar ani Footer (ty skládá každá stránka sama,
 *   viz src/app/page.tsx), takže si /ai drží vlastní hlavičku a patičku bez zdvojení.
 *   Globální Navbar se nehodí: kotvy #services… míří na sekce úvodní stránky.
 * - Stránka je jen česky (bez přepínače ?lang=); root wrapper má lang="cs",
 *   protože <html lang> se bere z cookie "locale".
 * - Middleware (src/middleware.ts) /ai nepřesměrovává, jen nastaví cookie "locale".
 * - Draft: stránka NENÍ v sitemap.ts ani v Navbaru.
 */
const TITLE = "AI do práce – workshopy Petra Kupky";

export const metadata: Metadata = {
  title: DRAFT ? `${TITLE} | NÁVRH` : TITLE,
  description:
    "Praktický workshop AI v každodenní práci pro malé firmy a školy na Mělnicku. Za půl dne, na vašich vlastních úkolech.",
  alternates: { canonical: CANONICAL },
  robots: DRAFT ? { index: false, follow: true } : { index: true, follow: true },
};

export default function AiPage() {
  return (
    <div lang="cs" className={styles.page}>
      {DRAFT && (
        <div className={styles.draftBanner}>
          NÁVRH stránky – neveřejné. Žlutě označená místa (<span className={styles.todo}>DOPLNIT</span>) musí Petr doplnit nebo schválit před zveřejněním.
        </div>
      )}
      <header className={styles.top}>
        <div className={styles.wrap}>
          <a className={styles.brand} href="#">AI do práce <span>·</span> Petr Kupka</a>
          <nav>
            <a href="#pro-koho">Pro koho</a>
            <a href="#program">Program</a>
            <a href="#ceny">Ceny</a>
            <a href="#pilot">Pilot</a>
            <a href="#faq">FAQ</a>
            <a href="#kontakt">Kontakt</a>
          </nav>
        </div>
      </header>

      <main>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={`${styles.wrap} ${styles.heroGrid}`}>
          <div>
            <span className={styles.eyebrow}>Workshop „AI v každodenní práci“</span>
            <h1>AI do práce. Za půl dne, na vašich vlastních úkolech.</h1>
            <p className={styles.lead}>Místní programátor, který vás naučí AI a pak postaví, co budete potřebovat. Učím malé firmy a školy na Mělnicku používat ChatGPT, Copilot a Gemini bezpečně a s užitkem. Přijedu za vámi.</p>
            <div className={styles.btns}>
              <a className={`${styles.btn} ${styles.primary}`} href="#kontakt">Chci termín workshopu</a>
              <a className={`${styles.btn} ${styles.ghost}`} href="#kontakt">Domluvit 20min hovor zdarma</a>
            </div>
            <p className={styles.small}>Půldenní workshop pro tým od 9 900 Kč · Školy: verze pro sborovnu · Mělník, Štětí, Roudnice, Neratovice, Kralupy</p>
          </div>
        </div>
      </section>

      {/* BOLESTI */}
      <section>
        <div className={styles.wrap}>
          <h2>Poznáváte se?</h2>
          <div className={`${styles.grid} ${styles.g3}`}>
            <div className={styles.card}><p>Odpovídání na e-maily a psaní textů vám zabere hodiny týdně.</p></div>
            <div className={styles.card}><p>Někdo v týmu ChatGPT používá, někdo se ho bojí, a nikdo neví, co do něj smí vkládat.</p></div>
            <div className={styles.card}><p>Slyšíte, že AI ušetří čas, ale nevíte, kde začít.</p></div>
          </div>
        </div>
      </section>

      {/* PRO KOHO */}
      <section className={styles.alt} id="pro-koho">
        <div className={styles.wrap}>
          <span className={styles.eyebrow}>Pro koho</span>
          <h2>Pro malé týmy a sborovny, bez technických znalostí</h2>
          <div className={`${styles.grid} ${styles.g2}`}>
            <div className={styles.card}>
              <span className={styles.tag}>Firmy</span>
              <h3>Malé firmy a kanceláře (3–30 lidí)</h3>
              <p>Účetní a realitní kanceláře, služby, vinařství a cestovní ruch, obchod. Všude, kde se hodně píše, odpovídá a pracuje s dokumenty.</p>
              <ul className={styles.check}>
                <li>e-maily, nabídky, odpovědi na poptávky</li>
                <li>shrnutí dokumentů a smluv, tabulky</li>
                <li>texty na web, sociální sítě, inzeráty</li>
                <li>bezpečně: co do AI vkládat a co ne</li>
              </ul>
            </div>
            <div className={styles.card}>
              <span className={styles.tag}>Školy</span>
              <h3>Pedagogický sbor ZŠ a SŠ</h3>
              <p>Učitelé, vedení školy i administrativa. Typicky odpoledne po výuce, přímo ve sborovně.</p>
              <ul className={styles.check}>
                <li>pracovní listy, testy, úlohy pro různé úrovně</li>
                <li>e-maily rodičům a další komunikace</li>
                <li>AI a žáci: podvádění, kritické myšlení, jak na to ve třídě</li>
                <li>společný návrh školních pravidel k AI</li>
              </ul>
            </div>
          </div>
          <p className={styles.note}>Není to kurz programování ani teorie o budoucnosti AI. Je to praktická práce na úkolech, které máte na stole teď.</p>
        </div>
      </section>

      {/* PROGRAM */}
      <section id="program">
        <div className={styles.wrap}>
          <span className={styles.eyebrow}>Program</span>
          <h2>Co se za 4 hodiny stihne</h2>
          <div className={styles.facts}>
            <span>4 hodiny</span>
            <span>u vás v kanceláři / ve sborovně, nebo online</span>
            <span>firmy 6–12 lidí · školy do 25 lidí</span>
            <span>každý s vlastním notebookem</span>
          </div>
          <p>Žádná teorie ze slajdů. Každý účastník si přinese 2–3 úkoly ze své práce a během workshopu je vyřeší s AI.</p>
          <table className={styles.program}>
            <thead><tr><th>Čas</th><th>Blok</th><th>Obsah</th></tr></thead>
            <tbody>
              <tr><td className={styles.time}>0:00–0:20</td><td><strong>Co AI umí a neumí</strong></td><td>Živá ukázka na úloze z vaší praxe. Proč si AI „vymýšlí“ a jak to poznat.</td></tr>
              <tr><td className={styles.time}>0:20–1:00</td><td><strong>Nástroje, které už máte</strong></td><td>ChatGPT, Microsoft Copilot (pokud máte M365), Gemini (pokud Google Workspace). Co je zdarma, co placené a kdy se placená verze vyplatí.</td></tr>
              <tr><td className={styles.time}>1:00–1:45</td><td><strong>Jak zadávat</strong></td><td>Kontext, role, příklad, formát výstupu, postupné zpřesňování. Každý si zkouší sám.</td></tr>
              <tr className={styles.break}><td className={styles.time}>1:45–2:00</td><td colSpan={2}>přestávka</td></tr>
              <tr><td className={styles.time}>2:00–3:00</td><td><strong>Vaše úlohy</strong></td><td>Firmy: e-maily, nabídky, shrnutí dokumentů, tabulky, texty, inzeráty.<br />Školy: pracovní listy, testy, diferenciace úloh, hodnocení, e-maily rodičům.</td></tr>
              <tr><td className={styles.time}>3:00–3:30</td><td><strong>Bezpečnost a pravidla</strong></td><td>Co do AI nevkládat (osobní údaje, smlouvy, hesla), pracovní vs. osobní účty, kontrola výstupů. Společně vyplníme pravidla na 1 stranu. U škol navíc blok „AI a žáci“.</td></tr>
              <tr><td className={styles.time}>3:30–4:00</td><td><strong>Plán a „co zautomatizovat“</strong></td><td>Každý si odnese 3 úlohy, které zítra udělá s AI. Skupina vybere 3 opakující se činnosti vhodné k automatizaci.</td></tr>
            </tbody>
          </table>
          <p className={styles.note}><strong>Školy, balíček 2 × 4 h:</strong> druhý blok jde do hloubky: konkrétní předměty, tvorba materiálů na příští týden a společný návrh školní směrnice k AI. <strong>Online varianta pro firmy:</strong> 2 × 1,5 h.</p>
        </div>
      </section>

      {/* CO SI ODNESETE */}
      <section className={styles.alt}>
        <div className={styles.wrap}>
          <span className={styles.eyebrow}>Co si odnesete</span>
          <h2>Nejen zážitek, ale věci, které použijete zítra</h2>
          <div className={`${styles.grid} ${styles.g3}`}>
            <div className={styles.card}><h3>Tahák se zadáními</h3><p>PDF s 25+ hotovými zadáními (prompty) pro váš obor nebo předmět.</p></div>
            <div className={styles.card}><h3>Pravidla AI na 1 stranu</h3><p>Šablona „co do AI ano a co ne“ pro firmu nebo školu, vyplněná společně na workshopu.</p></div>
            <div className={styles.card}><h3>Osvědčení</h3><p>Osvědčení o absolvování a prezenční listina (pro školy jako doklad k vzdělávání pedagogů).</p></div>
            <div className={styles.card}><h3>3 kandidáti na automatizaci</h3><p>Krátký seznam pro vedení: co se u vás opakuje a dalo by se zautomatizovat.</p></div>
            <div className={styles.card}><h3>14 dní dotazů e-mailem</h3><p>Když narazíte na problém při zkoušení, napíšete mi.</p></div>
            <div className={styles.card}><h3>30min follow-up</h3><p>Online setkání po 2 týdnech: co funguje, co ne a co dál.</p></div>
          </div>
        </div>
      </section>

      {/* CENY */}
      <section id="ceny">
        <div className={styles.wrap}>
          <span className={styles.eyebrow}>Ceny</span>
          <h2>Pevná cena za skupinu, žádná překvapení</h2>
          <div className={`${styles.grid} ${styles.g4}`}>
            <div className={`${styles.card} ${styles.priceCard} ${styles.featured}`}>
              <span className={styles.tag}>Firmy · zaváděcí</span>
              <h3>Půldenní workshop</h3>
              <div className={styles.price}>9 900 Kč <span className={styles.old}>14 900 Kč</span></div>
              <small className={styles.note} style={{ margin: 0 }}>pro prvních 5 firem</small>
              <ul><li>4 h u vás</li><li>6–12 lidí</li><li>vše z „Co si odnesete“</li></ul>
              <a className={`${styles.btn} ${styles.primary}`} href="#kontakt">Chci termín</a>
            </div>
            <div className={`${styles.card} ${styles.priceCard}`}>
              <span className={styles.tag}>Firmy</span>
              <h3>Půldenní workshop</h3>
              <div className={styles.price}>14 900 Kč</div>
              <small className={styles.note} style={{ margin: 0 }}>standardní cena</small>
              <ul><li>4 h u vás</li><li>6–12 lidí</li><li>vše z „Co si odnesete“</li></ul>
              <a className={`${styles.btn} ${styles.ghost}`} href="#kontakt">Chci termín</a>
            </div>
            <div className={`${styles.card} ${styles.priceCard}`}>
              <span className={styles.tag}>Školy</span>
              <h3>Sborovna</h3>
              <div className={styles.price}>12 900 Kč</div>
              <small className={styles.note} style={{ margin: 0 }}>za sborovnu</small>
              <ul><li>4 h ve sborovně</li><li>do 25 lidí</li><li>verze pro učitele + blok „AI a žáci“</li></ul>
              <a className={`${styles.btn} ${styles.ghost}`} href="#kontakt">Chci termín</a>
            </div>
            <div className={`${styles.card} ${styles.priceCard}`}>
              <span className={styles.tag}>Školy</span>
              <h3>Balíček 2 × 4 h</h3>
              <div className={styles.price}>19 900 Kč</div>
              <small className={styles.note} style={{ margin: 0 }}>celkem 8 hodin</small>
              <ul><li>2 odpoledne ve sborovně</li><li>do 25 lidí</li><li>druhý blok: předměty, materiály, směrnice k AI</li></ul>
              <a className={`${styles.btn} ${styles.ghost}`} href="#kontakt">Chci termín</a>
            </div>
          </div>
          <p className={styles.note}>
            Cesta v okruhu Mělník, Štětí, Roudnice nad Labem, Neratovice, Kralupy nad Vltavou je v ceně. Praha a dál po dohodě.<br />
            Nejsem plátce DPH, ceny jsou konečné.
          </p>
        </div>
      </section>

      {/* PILOT */}
      <section id="pilot" className={styles.alt}>
        <div className={styles.wrap}>
          <div className={styles.pilot}>
            <span className={styles.eyebrow} style={{ color: '#c7d2fe' }}>Pilotní nabídka</span>
            <h2>Pilotní workshopy zdarma, výměnou za referenci</h2>
            <p>Workshopy pod značkou AI do práce teprve rozjíždím, a proto mám k dispozici omezený počet pilotních míst zdarma: celkem tři, z toho nejvýše dvě pro školy. Na oplátku prosím o:</p>
            <ol>
              <li>krátkou písemnou referenci (2–3 věty) se jménem a funkcí a souhlas s uvedením názvu organizace na webu,</li>
              <li>souhlas s 2–3 fotkami z workshopu,</li>
              <li>krátký dotazník hned po workshopu a 20min hovor po 2 týdnech (co lidé opravdu používají),</li>
              <li>30 minut s vedením na sepsání 3 činností, které by šlo zautomatizovat.</li>
            </ol>
            <p><strong>Pilotní termíny do 15. 12. 2026.</strong></p>
            <a className={`${styles.btn} ${styles.primary}`} href="#kontakt">Chci pilotní termín</a>
          </div>
        </div>
      </section>

      {/* DALŠÍ KROKY */}
      <section>
        <div className={styles.wrap}>
          <span className={styles.eyebrow}>Po workshopu</span>
          <h2>Další kroky: když najdeme, co vás zdržuje, umím to postavit</h2>
          <p className={styles.lead}>Jsem programátor, ne jen lektor. Pokud se na workshopu ukáže něco, co se opakuje každý den, můžeme to zautomatizovat. Je to nabídka, ne podmínka.</p>
          <div className={`${styles.grid} ${styles.g3}`}>
            <div className={styles.card}>
              <span className={styles.tag}>1</span>
              <h3>AI audit / mapa příležitostí</h3>
              <p>2–3 h s vedením, rozbor 3–5 procesů, doporučení a odhad, kolik času by se dalo ušetřit.</p>
              <div className={styles.price} style={{ fontSize: '1.4rem' }}>4 900 Kč</div>
              <p className={styles.note} style={{ marginTop: '4px' }}>Při následné implementaci odečtu z ceny.</p>
            </div>
            <div className={styles.card}>
              <span className={styles.tag}>2</span>
              <h3>Automatizace jednoho procesu</h3>
              <p>Například třídění poptávek z webu do tabulky s návrhem odpovědi, ranní souhrn e-mailů nebo zpracování faktur a PDF.</p>
              <div className={styles.price} style={{ fontSize: '1.4rem' }}>8 000–20 000 Kč</div>
              <p className={styles.note} style={{ marginTop: '4px' }}>Jednorázově. Provoz nástrojů účtuji zvlášť a předem ho vyčíslím.</p>
            </div>
            <div className={styles.card}>
              <span className={styles.tag}>3</span>
              <h3>Chatbot nad vašimi podklady</h3>
              <p>Asistent, který odpovídá z vašeho ceníku, FAQ a dokumentů, na webu nebo interně, s předáním na člověka.</p>
              <div className={styles.price} style={{ fontSize: '1.4rem' }}>15 000–30 000 Kč</div>
              <p className={styles.note} style={{ marginTop: '4px' }}>Plus provoz, vždy předem vyčíslený.</p>
            </div>
          </div>
          <p className={styles.note}>Na přání i měsíční podpora (dotazy, drobné úpravy, nová zadání): 1 500–3 000 Kč / měsíc.</p>
        </div>
      </section>

      {/* O MNĚ */}
      <section className={styles.alt} id="o-mne">
        <div className={styles.wrap}>
          <span className={styles.eyebrow}>Kdo vás bude učit</span>
          <h2>Petr Kupka, Mělník</h2>
          <div className={styles.about}>
            <img
              className={styles.avatar}
              src="/img/petr-kupka.jpg"
              alt="Petr Kupka"
              width={200}
              height={200}
              loading="lazy"
            />
            <div className={styles.aboutText}>
              <p>Jsem Petr Kupka, vývojář softwaru s 13 lety praxe. Nejvíc se pohybuji v Javě a Spring Bootu, na frontendu v Angularu, Reactu a Next.js a v cloudu na AWS. Vyvíjím systémy, na které se lidé musí spolehnout, a AI nástroje při práci používám každý den – nejen k psaní kódu, ale i k analýze, dokumentaci a automatizaci rutinních úkolů. Proto vím, co opravdu funguje a kde je potřeba opatrnost.</p>
              <p>Workshopy proto stavím na konkrétních příkladech z reálné práce, ne na teorii. Pod značkou CheapApps navíc nabízím weby, aplikace a kurzy programování a AI.</p>
            </div>
          </div>
          <h3 style={{ marginTop: '32px' }}>Reference</h3>
          <div className={styles.todoBlock}>
            <p style={{ margin: 0 }}><strong>DOPLNIT po pilotech:</strong> citace účastníků workshopu (jméno, funkce, organizace) a fotky. Do té doby sem nic nepsat. Případně krátký odkaz na hotové weby na cheapps.cz (Antik Spomysl, Tomáš Hušák Photography, Silo Střednice).</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq">
        <div className={styles.wrap}>
          <span className={styles.eyebrow}>Časté otázky</span>
          <h2>FAQ</h2>
          <details>
            <summary>Potřebujeme nějaké technické znalosti?</summary>
            <p>Ne. Stačí umět pracovat s e-mailem a prohlížečem. Workshop je určený lidem, kteří AI zatím nepoužívají nebo jen občas.</p>
          </details>
          <details>
            <summary>Co si máme připravit?</summary>
            <p>Projektor, wifi a vlastní notebooky. A každý 2–3 konkrétní úkoly ze své práce (např. e-mail, na který se nechce odpovídat, dokument ke shrnutí, pracovní list). Bez citlivých údajů, ty si na workshopu ukážeme, jak řešit.</p>
          </details>
          <details>
            <summary>Kolik lidí se může zúčastnit?</summary>
            <p>U firem 6–12 lidí, aby si každý stihl vše vyzkoušet sám. Ve sborovně do 25 lidí. U větší skupiny uděláme dva běhy.</p>
          </details>
          <details>
            <summary>Je to bezpečné? Co s osobními údaji a daty klientů?</summary>
            <p>Bezpečnosti je věnovaný samostatný blok: co do AI nevkládat, rozdíl mezi osobním a pracovním účtem, nastavení, kontrola výstupů. Odnesete si pravidla na 1 stranu, která si sami upravíte.</p>
          </details>
          <details>
            <summary>Jaké nástroje budeme používat? Musíme si něco kupovat?</summary>
            <p>Hlavně ty, které už máte nebo které jsou zdarma: ChatGPT, Microsoft Copilot (pokud máte Microsoft 365), Gemini (pokud máte Google Workspace). Ukážu, kdy se placená verze vyplatí a kdy ne.</p>
          </details>
          <details>
            <summary>Dá se workshop pro školu zaplatit ze šablon OP JAK?</summary>
            <p>Balíček 2 × 4 h má 8 hodin, a odpovídá tak minimálnímu rozsahu vzdělávání v šablonách „Vzdělávání pracovníků ve vzdělávání“, kde je umělá inteligence mezi podporovanými tématy. Zda to jde ve vašem případě, záleží na schváleném projektu vaší školy, proto si to prosím ověřte ve svém projektu. Osvědčení a prezenční listinu dodám. <span className={styles.todo}>OVĚŘIT před zveřejněním</span></p>
          </details>
          <details>
            <summary>Kde workshop probíhá?</summary>
            <p>U vás: v kanceláři nebo ve sborovně. Pro firmy i online (2 × 1,5 h). Cesta v okolí Mělníka, Štětí, Roudnice, Neratovic a Kralup je v ceně.</p>
          </details>
          <details>
            <summary>Kdy se dá workshop uspořádat?</summary>
            <p>Nejčastěji odpoledne. Konkrétní termín domluvíme podle vás. <span className={styles.todo}>DOPLNIT: reálné dny/časy, které můžeš nabídnout</span></p>
          </details>
        </div>
      </section>

      {/* KONTAKT */}
      <section className={styles.alt} id="kontakt">
        <div className={styles.wrap}>
          <span className={styles.eyebrow}>Kontakt</span>
          <h2>Chcete workshop pro svůj tým nebo sborovnu?</h2>
          <p className={styles.lead}>Napište, kolik vás je a čemu se věnujete. Do 24 hodin pošlu návrh termínu a programu.</p>
          <div className={`${styles.grid} ${styles.g2}`} style={{ alignItems: 'start' }}>
            <form className={`${styles.contact} ${styles.card}`} action={MAILTO_FORM} method="post" encType="text/plain">
              <label>Jméno<input type="text" name="jmeno" autoComplete="name" /></label>
              <label>E-mail<input type="email" name="email" autoComplete="email" /></label>
              <label>Organizace<input type="text" name="organizace" autoComplete="organization" /></label>
              <label>Typ
                <select name="typ"><option>Firma</option><option>Škola</option><option>Pilotní workshop</option><option>Jiné</option></select>
              </label>
              <label>Počet lidí<input type="number" name="pocet" min={1} /></label>
              <label>Telefon (nepovinné)<input type="tel" name="telefon" autoComplete="tel" /></label>
              <label className={styles.full}>Zpráva<textarea name="zprava" rows={4} placeholder="Např. jsme účetní kancelář, 8 lidí, nejvíc času nám berou dotazy klientů…" /></label>
              <p className={`${styles.full} ${styles.note}`} style={{ margin: 0 }}>Odesláním souhlasíte se zpracováním údajů za účelem odpovědi. <span className={styles.todo}>DOPLNIT: odkaz na zásady ochrany osobních údajů</span></p>
              <div className={styles.full}><button className={`${styles.btn} ${styles.primary}`} type="submit">Chci termín workshopu</button></div>
            </form>
            <div className={`${styles.card} ${styles.contactDirect}`}>
              <h3>Nebo napište či zavolejte přímo</h3>
              <p>E-mail: <a href="mailto:info@cheapps.cz">info@cheapps.cz</a></p>
              <p>Telefon: <a href="tel:+420732579117">+420 732 579 117</a></p>
              <p style={{ marginTop: '1em' }}>Raději se nejdřív zeptáte? <strong>Domluvme 20min hovor zdarma</strong>, nezávazně.</p>
              <p><a className={`${styles.btn} ${styles.ghost}`} href="mailto:info@cheapps.cz?subject=Domluva%2020min%20hovoru%20%E2%80%93%20AI%20workshop">Domluvit hovor e-mailem</a></p>
            </div>
          </div>
        </div>
      </section>

      </main>

      <footer>
        <div className={styles.wrap}>
          <p><strong style={{ color: '#fff' }}>AI do práce – workshopy Petra Kupky</strong> · služba <a href="https://cheapps.cz">CheapApps</a></p>
          <p>Provozovatel: Petr Kupka · IČO: 17989027 · Sídlo: Družstevní 523, 411 08 Štětí · Nejsem plátce DPH · <a href="mailto:info@cheapps.cz">info@cheapps.cz</a></p>
          <p><span className={styles.todo}>DOPLNIT: stránka Ochrana osobních údajů</span> · Mělník, Štětí, Roudnice nad Labem, Neratovice, Kralupy nad Vltavou, Praha</p>
        </div>
      </footer>
    </div>
  );
}

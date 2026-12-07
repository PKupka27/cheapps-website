export const locales = ["cs", "en"] as const;
export type Locale = (typeof locales)[number];

export const translations = {
  cs: {
    nav: {
      services: "Služby",
      portfolio: "Projekty",
      education: "Vzdělávání",
      about: "O nás",
      faqNav: "FAQ",
      locations: "Kde působíme",
      contact: "Kontakt",
    },
    hero: {
      badge: "Vývoj softwaru · AI · Vzdělávání",
      title: "Digitální řešení\npro váš úspěch",
      slogan: "Cheap Apps — cenově přívětivé softwarové řešení a weby bez kompromisů v kvalitě.",
      subtitle:
        "Vyvíjíme software a moderní webové i mobilní aplikace, integrujeme AI a vzděláváme programátory budoucnosti – pro firmy, školy i jednotlivce v okolí Mělníka, Štětí, Roudnice nad Labem a Prahy.",
      cta: "Zjistit více",
      ctaContact: "Kontaktujte nás",
    },
    services: {
      title: "Co nabízíme",
      subtitle:
        "Komplexní softwarové a digitální služby od vývoje po vzdělávání – vše pod jednou střechou.",
      items: [
        {
          icon: "globe",
          title: "Webový software a aplikace",
          desc: "Moderní, rychlé a bezpečné weby a webové aplikace postavené na nejnovějších technologiích (React, Next.js, Angular). Backend primárně v Java Spring Boot, hosting a cloudové služby na AWS. Software na míru přesně pro vaše potřeby.",
        },
        {
          icon: "refresh",
          title: "Modernizace softwaru a systémů",
          desc: "Převedeme váš zastaralý software, weby a aplikace na moderní technologie – rychleji, bezpečněji a s lepší uživatelskou zkušeností. Specializujeme se na převod WordPressu do moderních frameworků (Next.js, React) – vyšší výkon, bezpečnost a žádné pluginy.",
        },
        {
          icon: "search",
          title: "Optimalizace pro AI vyhledávání (GEO + AEO)",
          desc: "Připravíme váš obsah na generativní vyhledávání (Google AI Overviews, ChatGPT, Perplexity). GEO a AEO zajistí, že váš web AI cituje jako relevantní odpověď.",
        },
        {
          icon: "briefcase",
          title: "IT Consulting, návrh & UX",
          desc: "Pomůžeme vám navrhnout správné řešení. Analýza potřeb, návrh architektury, UX/UI design a technologické poradenství – aby váš projekt stál na pevných základech od prvního dne.",
        },
        {
          icon: "cpu",
          title: "Integrace AI",
          desc: "Přidáme inteligenci do vašich aplikací: chatboti, automatizace, analýza dat, doporučovací systémy i vlastní AI modely.",
        },
        {
          icon: "graduation",
          title: "Kurzy programování",
          desc: "Praktické kurzy vývoje webu, aplikací a mobilů pro začátečníky i pokročilé – pro školy, firmy i veřejnost.",
        },
        {
          icon: "brain",
          title: "Kurzy AI & adoptování AI",
          desc: "Naučíme vás, jak AI využívat v programování i každodenní práci. Kurzy pro školy, firmy i zvídavé jednotlivce.",
        },
        {
          icon: "smartphone",
          title: "Mobilní aplikace",
          desc: "Nativní i cross-platform mobilní aplikace pro iOS a Android. Intuitivní UX a výkon na prvním místě.",
        },
      ],
    },
    whyUs: {
      title: "Proč CheapApps?",
      subtitle: "Jsme lokální partner na vývoj softwaru s globálním přehledem.",
      items: [
        {
          title: "Lokální dostupnost",
          desc: "Jsme blízko vás – Mělník, Štětí, Roudnice nad Labem i Praha. Lokální firma na vývoj softwaru s osobním přístupem a rychlou reakcí.",
        },
        {
          title: "Přijatelné ceny",
          desc: "Profesionální kvalita bez zbytečných přirážek. Transparentní ceník a žádná skrytá překvapení.",
        },
        {
          title: "Moderní technologie",
          desc: "Backend primárně v Java Spring Boot, frontend v Next.js a React. Nasazujeme na cloudové infrastruktuře AWS (S3, SES, Amplify). Váš projekt bude připraven na budoucnost.",
        },
        {
          title: "Komplexní řešení",
          desc: "Od analýzy přes vývoj až po údržbu a vzdělávání týmu. Jeden partner pro všechny digitální potřeby.",
        },
      ],
    },
    education: {
      title: "Vzdělávání & Kurzy",
      subtitle:
        "Investujte do budoucnosti – vašeho nebo vašich studentů. Nabízíme kurzy pro všechny věkové skupiny a úrovně.",
      courses: [
        {
          level: "Začátečníci",
          title: "Základy programování",
          desc: "HTML, CSS, JavaScript, základy Javy a programování s AI. Ideální pro žáky základních a středních škol.",
          tags: ["HTML/CSS", "JavaScript / Java", "AI programování"],
        },
        {
          level: "Střední úroveň",
          title: "Vývoj webových aplikací",
          desc: "React, Next.js, databáze a REST API. Pro dospělé, kteří chtějí kariérní posun nebo rozjet vlastní projekt.",

          tags: ["React", "Next.js", "API"],
        },
        {
          level: "Pro firmy & školy",
          title: "AI v programování a práci",
          desc: "GitHub Copilot, ChatGPT, automatizace a prompt engineering. Naučíme váš tým pracovat s AI efektivně.",

          tags: ["AI nástroje", "Produktivita", "Firmy"],
        },
        {
          level: "Pro každého",
          title: "Adopce AI v každodenní práci",
          desc: "Jak AI mění firmy a jaké nástroje využít dnes. Praktický workshop bez nutnosti technických znalostí.",

          tags: ["ChatGPT", "Automatizace", "Bez kódování"],
        },
      ],
      cta: "Mám zájem o kurz",
    },
    locations: {
      title: "Kde působíme",
      subtitle:
        "Lokální přístup s profesionálním zázemím. Setkáme se u vás nebo online.",
      items: [
        {
          city: "Mělník",
          desc: "Vývoj softwaru, schůzky, workshopy a osobní konzultace.",
        },
        {
          city: "Štětí",
          desc: "Hlavní sídlo. Vývoj softwaru, kurzy a vzdělávací programy pro místní školy a firmy.",
        },
        {
          city: "Roudnice nad Labem",
          desc: "Vývoj, poradenství a podpora pro místní podnikatele.",
        },
        {
          city: "Praha",
          desc: "Spolupráce s pražskými firmami a startupovým ekosystémem.",
        },
      ],
    },
    contact: {
      title: "Začněme spolupracovat",
      subtitle:
        "Máte projekt, nápad nebo chcete zjistit více o kurzech? Napište nám – odpovíme do 24 hodin.",
      name: "Jméno",
      email: "E-mail",
      subject: "Předmět",
      subjectOptions: [
        "Webová aplikace",
        "Mobilní aplikace",
        "Modernizace systému",
        "Integrace AI",
        "Kurzy a vzdělávání",
        "Jiné",
      ],
      message: "Zpráva",
      send: "Odeslat zprávu",
      phone: "Telefon",
      emailLabel: "E-mail",
      orContact: "Nebo nás kontaktujte přímo",
    },
    faq: {
      title: "Časté dotazy",
      subtitle: "Odpovědi na nejčastější otázky klientů – přehledně a bez zbytečných oklik.",
      items: [
        {
          q: "Kolik stojí vývoj webové aplikace nebo webu na míru?",
          a: "Cena závisí na rozsahu a složitosti projektu. Jednoduchý prezentační web začíná od jednotek tisíc korun, komplexní webová aplikace pak od desítek tisíc. Vždy připravíme nezávaznou kalkulaci zdarma. Naším cílem jsou cenově přívětivá řešení bez kompromisů v kvalitě.",
        },
        {
          q: "Jak dlouho trvá vývoj mobilní nebo webové aplikace?",
          a: "Jednoduchý prezentační web zvládneme do týdne. Mobilní aplikace nebo komplexnější webová aplikace pak v rámci týdnů, větší projekty v rámci měsíců. Přesný harmonogram vždy probereme na úvodní konzultaci a přizpůsobíme vašim potřebám.",
        },
        {
          q: "Co je GEO a AEO optimalizace a proč ji potřebuji?",
          a: "GEO (Generative Engine Optimization) a AEO (Answer Engine Optimization) jsou moderní metody optimalizace pro AI vyhledávače jako Google AI Overviews, ChatGPT nebo Perplexity. Zatímco klasické SEO cílí na pozici ve výsledcích vyhledávání, GEO/AEO zajišťuje, aby váš web AI citovalo jako autoritativní odpověď na dotaz uživatele. Pro firmy je to klíčová výhoda do budoucna.",
        },
        {
          q: "Nabízíte kurzy programování pro děti a žáky škol?",
          a: "Ano. Máme kurzy pro žáky základních i středních škol zaměřené na základy HTML, CSS a JavaScriptu, ale také Javy a programování s využitím AI nástrojů. Výuka probíhá formou praktických projektů a je přizpůsobena věku a úrovni studentů. Spolupracujeme se školami i se zájmovými kroužky v okolí Mělníka, Štětí a Roudnice nad Labem.",
        },
        {
          q: "Pomůžete nám integrovat AI do stávající aplikace nebo firemního procesu?",
          a: "Ano. Integrujeme hotová AI řešení (ChatGPT API, Google Gemini, Mistral) i vyvíjíme vlastní modely. Typické případy zahrnují chatboty pro zákaznickou podporu, automatizaci opakujících se úkolů, analýzu dat nebo doporučovací systémy. Vše přizpůsobíme vašemu systému a rozpočtu.",
        },
        {
          q: "Převedete nám web z WordPressu do moderních technologií?",
          a: "Ano, to je jedna z našich nejčastějších zakázek. WordPress je skvělý pro začátky, ale časem přináší problémy s výkonem, bezpečností a rostoucím počtem pluginů. Přeneseme váš obsah do moderního frameworku (Next.js, React) – výsledkem je výrazně rychlejší web, nižší náklady na provoz, žádné pluginy a navíc výrazně lepší SEO a AEO skóre pro AI vyhledávače.",
        },
        {
          q: "Pracujete i pro malé firmy a živnostníky z okolí Mělníka?",
          a: "Rozhodně ano. Velká část našich klientů jsou právě malé firmy, živnostníci a místní podnikatelé z Mělníka, Štětí, Roudnice nad Labem a okolí. Jsme dostupní osobně i online a vždy se snažíme najít řešení, které odpovídá reálnému rozpočtu malého byznysu.",
        },
        {
          q: "Hledám firmu na vývoj softwaru v Mělníku – co nabízíte?",
          a: "CheapApps je lokální firma zaměřená na vývoj softwaru a aplikací se sídlem ve Štětí, která působí především na Mělnicku. Navrhujeme a vyvíjíme software na míru: webové aplikace, mobilní aplikace, firemní systémy a softwarová řešení pro malé i střední firmy. Pracujeme osobně v okolí Mělníka, Štětí, Roudnice nad Labem i vzdáleně po celé ČR. Kontaktujte nás pro bezplatnou konzultaci.",
        },
      ],
    },
    portfolio: {
      title: "Realizované projekty",
      subtitle: "Vybrané projekty z naší praxe – weby, aplikace a systémy pro reálné klienty.",
      internalBadge: "Interní / admin",
      moreTitle: "+ desítky dalších interních řešení",
      moreDesc: "Firemní systémy, e-shopy, portály a mobilní aplikace pro klienty z průmyslu, retailu, vzdělávání, zemědělství a dalších odvětví.",
      visitSite: "Navštívit web",
    },
    footer: {
      tagline: "Cheap Apps — cenově přívětivé softwarové řešení a weby bez kompromisů v kvalitě.",
      services: "Služby",
      education: "Vzdělávání",
      company: "Společnost",
      rights: "Všechna práva vyhrazena.",
      privacy: "Ochrana soukromí",
      terms: "Podmínky použití",
    },
  },
  en: {
    nav: {
      services: "Services",
      portfolio: "Projects",
      education: "Education",
      about: "About",
      faqNav: "FAQ",
      locations: "Locations",
      contact: "Contact",
    },
    hero: {
      badge: "Development · AI · Education",
      title: "Digital solutions\nfor your success",
      slogan: "Cheap Apps — affordable applications and websites without compromising on quality.",
      subtitle:
        "We build modern web and mobile applications, integrate AI, and educate the programmers of tomorrow – for companies, schools, and individuals in the Melnik (Mělník), Štětí, Roudnice, and Prague regions of the Czech Republic.",
      cta: "Learn more",
      ctaContact: "Contact us",
    },
    services: {
      title: "What we offer",
      subtitle:
        "Full-stack digital services from development to education – all under one roof.",
      items: [
        {
          icon: "globe",
          title: "Web Applications",
          desc: "Modern, fast, and secure websites and web apps built on the latest technologies (React, Next.js, Angular). Backend primarily in Java Spring Boot, hosting and cloud services on AWS.",
        },
        {
          icon: "refresh",
          title: "System Modernization",
          desc: "We migrate your legacy websites and applications to modern tech stacks – faster, safer, and with a better user experience. We specialise in migrating WordPress sites to modern frameworks (Next.js, React) – better performance, security, and no plugin headaches.",
        },
        {
          icon: "search",
          title: "AI Search Optimisation (GEO + AEO)",
          desc: "We optimise your content for generative search engines (Google AI Overviews, ChatGPT, Perplexity). GEO and AEO ensure AI engines cite your site as the authoritative answer.",
        },
        {
          icon: "briefcase",
          title: "IT Consulting, Design & UX",
          desc: "We help you design the right solution. Requirements analysis, architecture design, UX/UI design, and technology consulting – so your project is built on solid foundations from day one.",
        },
        {
          icon: "cpu",
          title: "AI Integration",
          desc: "We bring intelligence to your apps: chatbots, automation, data analysis, recommendation engines, and custom AI models.",
        },
        {
          icon: "graduation",
          title: "Programming Courses",
          desc: "Hands-on web, app, and mobile development courses for beginners and advanced learners – schools, companies, and the public.",
        },
        {
          icon: "brain",
          title: "AI Courses & AI Adoption",
          desc: "Learn how to use AI in programming and daily work. Courses for schools, businesses, and curious individuals.",
        },
        {
          icon: "smartphone",
          title: "Mobile Applications",
          desc: "Native and cross-platform mobile apps for iOS and Android. Intuitive UX and performance first.",
        },
      ],
    },
    whyUs: {
      title: "Why CheapApps?",
      subtitle: "A local partner with a global perspective.",
      items: [
        {
          title: "Local presence",
          desc: "We're based in Štětí, Central Bohemia, and serve the Mělník area, Roudnice nad Labem, and Prague. Personal approach and fast response time.",
        },
        {
          title: "Affordable pricing",
          desc: "Professional quality without unnecessary markups. Transparent pricing and no hidden surprises.",
        },
        {
          title: "Modern technology",
          desc: "Java Spring Boot on the backend, Next.js and React on the frontend. We deploy on AWS cloud infrastructure (S3, SES, Amplify). Your project will be ready for the future.",
        },
        {
          title: "End-to-end solutions",
          desc: "From analysis through development to maintenance and team training. One partner for all your digital needs.",
        },
      ],
    },
    education: {
      title: "Education & Courses",
      subtitle:
        "Invest in the future – yours or your students'. We offer courses for all age groups and skill levels.",
      courses: [
        {
          level: "Beginners",
          title: "Programming Fundamentals",
          desc: "HTML, CSS, JavaScript, Java basics, and programming with AI. Perfect for primary and secondary school students.",
          tags: ["HTML/CSS", "JavaScript / Java", "AI Programming"],
        },
        {
          level: "Intermediate",
          title: "Web Application Development",
          desc: "React, Next.js, databases, and REST APIs. For adults seeking a career shift or to launch their own project.",

          tags: ["React", "Next.js", "API"],
        },
        {
          level: "Companies & Schools",
          title: "AI in Programming & Work",
          desc: "GitHub Copilot, ChatGPT, automation, and prompt engineering. Teach your team to work with AI effectively.",

          tags: ["AI Tools", "Productivity", "Business"],
        },
        {
          level: "Everyone",
          title: "Adopting AI in Daily Work",
          desc: "How AI is reshaping businesses and which tools to use today. A practical workshop, no technical background required.",

          tags: ["ChatGPT", "Automation", "No-code"],
        },
      ],
      cta: "I'm interested in a course",
    },
    locations: {
      title: "Where we operate",
      subtitle:
        "Local presence with professional backing. Meet us in person or online.",
      items: [
        {
          city: "Mělník",
          desc: "Software development, meetings, workshops, and personal consultations.",
        },
        {
          city: "Štětí",
          desc: "Main office. Software development, courses, and educational programs for local schools and companies.",
        },
        {
          city: "Roudnice nad Labem",
          desc: "Development, consulting, and support for local entrepreneurs.",
        },
        {
          city: "Prague",
          desc: "Collaboration with Prague-based companies and the startup ecosystem.",
        },
      ],
    },
    contact: {
      title: "Let's work together",
      subtitle:
        "Have a project, an idea, or want to learn more about our courses? Write to us – we reply within 24 hours.",
      name: "Name",
      email: "Email",
      subject: "Subject",
      subjectOptions: [
        "Web application",
        "Mobile application",
        "System modernization",
        "AI integration",
        "Courses & education",
        "Other",
      ],
      message: "Message",
      send: "Send message",
      phone: "Phone",
      emailLabel: "Email",
      orContact: "Or contact us directly",
    },
    faq: {
      title: "Frequently Asked Questions",
      subtitle: "Straight answers to the questions our clients ask most often.",
      items: [
        {
          q: "How much does a custom web application or website cost?",
          a: "The price depends on the scope and complexity of the project. A simple presentation website starts at a few thousand CZK, while a complex web application starts from tens of thousands. We always prepare a free, no-obligation quote. Our goal is affordable solutions without compromising on quality.",
        },
        {
          q: "How long does it take to develop a mobile or web application?",
          a: "A simple presentation website can be ready within a week. A mobile app or more complex web application takes weeks, larger projects a few months. We always discuss the exact timeline in an initial consultation and adjust it to your needs.",
        },
        {
          q: "What is GEO and AEO optimisation and why do I need it?",
          a: "GEO (Generative Engine Optimization) and AEO (Answer Engine Optimization) are modern optimisation techniques for AI search engines such as Google AI Overviews, ChatGPT, and Perplexity. While classic SEO targets ranking in search results, GEO/AEO ensures that AI cites your website as the authoritative answer to a user's query. This is a key competitive advantage for the future.",
        },
        {
          q: "Do you offer programming courses for children and school students?",
          a: "Yes. We run courses for primary and secondary school students focused on HTML, CSS, JavaScript, Java basics, and programming with AI tools. Teaching is project-based and adapted to the age and level of the students. We work with schools and after-school clubs in the Melnik (Mělník), Štětí, and Roudnice nad Labem area.",
        },
        {
          q: "Can you help us integrate AI into an existing application or business process?",
          a: "Yes. We integrate ready-made AI solutions (ChatGPT API, Google Gemini, Mistral) and also develop custom models. Typical use cases include customer support chatbots, automation of repetitive tasks, data analysis, and recommendation systems. Everything is tailored to your system and budget.",
        },
        {
          q: "Can you migrate our website from WordPress to modern technologies?",
          a: "Yes, this is one of our most common projects. WordPress is great to start with, but over time it brings performance, security, and plugin management issues. We migrate your content to a modern framework (Next.js, React) – the result is a significantly faster website, lower running costs, no plugin updates, and notably better SEO and AEO scores for AI search engines.",
        },
        {
          q: "Do you work with small businesses and sole traders from the Melnik area?",
          a: "Absolutely. A large part of our clients are small businesses, sole traders, and local entrepreneurs from Melnik (Mělník), Štětí, Roudnice nad Labem, and the surrounding area. We are available in person and online, and we always aim to find a solution that fits the real budget of a small business.",
        },
        {
          q: "I'm looking for an app or software developer in Melnik — what does CheapApps offer?",
          a: "CheapApps is a software and application development studio based in Štětí, Czech Republic, serving the Melnik (Mělník) area. We build custom web applications, mobile apps, and business software for companies and individuals in Melnik, Štětí, Roudnice nad Labem, Prague, and across Central Bohemia. We work both in person and remotely. Contact us for a free consultation.",
        },
      ],
    },
    portfolio: {
      title: "Our work",
      subtitle: "A selection of projects we have delivered – websites, applications, and systems for real clients.",
      internalBadge: "Internal / admin",
      moreTitle: "+ dozens of internal solutions",
      moreDesc: "Business systems, e-shops, portals, and mobile apps for clients in manufacturing, retail, education, agriculture, and more.",
      visitSite: "Visit site",
    },
    footer: {
      tagline: "Cheap Apps — affordable applications and websites without compromising on quality.",
      services: "Services",
      education: "Education",
      company: "Company",
      rights: "All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms of Use",
    },
  },
} as const;

export type Translations = (typeof translations)[Locale];

export function getT(locale: string): Translations {
  const l = locales.includes(locale as Locale) ? (locale as Locale) : "cs";
  return translations[l];
}

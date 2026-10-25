import type { Metadata } from "next";
import { getT } from "@/lib/i18n";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import WhyUs from "@/components/WhyUs";
import Education from "@/components/Education";
import Faq from "@/components/Faq";
import Locations from "@/components/Locations";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

interface Props {
  searchParams: Promise<{ lang?: string }>;
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { lang } = await searchParams;
  const locale = lang === "en" ? "en" : "cs";
  const isCs = locale === "cs";

  const title = isCs
    ? "Vývoj aplikací a webů na míru Mělnicko | AI integrace – CheapApps"
    : "Custom Web & App Development in Mělník Region | AI Integration – CheapApps";

  const description = isCs
    ? "Weby a aplikace na míru (Spring Boot, Next.js, AWS), integrace AI do firem a kurzy programování a AI. Mělnicko, Štětí, Roudnice, Praha. Kalkulace zdarma."
    : "Custom websites and apps (Spring Boot, Next.js, AWS), AI integration for businesses, programming and AI courses. Mělník region, Štětí, Roudnice, Prague.";

  const keywords = isCs
    ? "vývoj softwaru, software na míru, softwarové řešení, vývoj aplikací, webové aplikace, mobilní aplikace, AI integrace, kurzy programování, Mělník, Štětí, Roudnice nad Labem, Praha, modernizace webu, vývoj webu, digitalizace, software mělník"
    : "software development Melnik, app development Melnik, web development Melnik, Melnik applications, software company Melnik, Melnik Czech Republic, Central Bohemia software, CheapApps, custom software, web applications, mobile apps, AI integration, programming courses, Mělník, Štětí, Roudnice nad Labem, Prague, website modernization, digitalization";

  const canonicalUrl = isCs ? "https://cheapps.cz/" : "https://cheapps.cz/?lang=en";

  return {
    metadataBase: new URL("https://cheapps.cz"),
    title: {
      default: title,
      template: "%s | CheapApps",
    },
    description,
    keywords,
    authors: [{ name: "CheapApps", url: "https://cheapps.cz" }],
    creator: "CheapApps",
    publisher: "CheapApps",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: isCs ? "cs_CZ" : "en_US",
      alternateLocale: isCs ? ["en_US"] : ["cs_CZ"],
      url: canonicalUrl,
      siteName: "CheapApps",
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@cheapapps",
    },
    // POZOR: `alternates` (canonical + hreflang) tady záměrně NENÍ. Next.js 15.3 u adres s cestou "/"
    // zahazuje query string, takže `/?lang=en` dostalo canonical i hreflang "https://cheapps.cz"
    // (angličtina by se tvářila jako duplikát češtiny). Odkazy proto vykreslujeme přímo v <Home />
    // (React 19 je přesune do <head>), viz LanguageLinks níže.
  };
}

function LanguageLinks({ locale }: { locale: string }) {
  const csUrl = "https://cheapps.cz/";
  const enUrl = "https://cheapps.cz/?lang=en";
  return (
    <>
      <link rel="canonical" href={locale === "en" ? enUrl : csUrl} />
      <link rel="alternate" hrefLang="cs" href={csUrl} />
      <link rel="alternate" hrefLang="en" href={enUrl} />
      <link rel="alternate" hrefLang="x-default" href={csUrl} />
    </>
  );
}

export default async function Home({ searchParams }: Props) {
  const { lang } = await searchParams;
  const locale = lang === "en" ? "en" : "cs";
  const t = getT(locale);

  const SITE_URL = "https://cheapps.cz";

  // Strukturovaná data: Organization + LocalBusiness/ProfessionalService (@graph).
  // FAQPage je už generované v komponentě Faq.tsx (jen jednou na stránku), proto ho sem neduplikujeme.
  // Bez aggregateRating / recenzí. sameAs zatím vynecháno (na webu není ověřený profil).
  const schemaJson = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "CheapApps",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo.png`,
          width: 270,
          height: 268,
        },
        email: "info@cheapps.cz",
        telephone: "+420732579117",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Družstevní 523",
          addressLocality: "Štětí",
          postalCode: "411 08",
          addressCountry: "CZ",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+420732579117",
          email: "info@cheapps.cz",
          contactType: "customer service",
          availableLanguage: ["Czech", "English"],
        },
      },
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": `${SITE_URL}/#localbusiness`,
        name: "CheapApps",
        description:
          locale === "cs"
            ? "Vývoj softwaru a aplikací na míru, webové a mobilní aplikace, AI integrace, GEO/AEO optimalizace a vzdělávání v programování. Cenově přívětivé softwarové řešení v okolí Mělníka a Prahy."
            : "Custom software and application development, web and mobile apps, AI integration, GEO/AEO optimisation, and programming education. Affordable software solutions in Melnik (Mělník) and Prague, Czech Republic.",
        url: SITE_URL,
        image: `${SITE_URL}/logo.png`,
        logo: `${SITE_URL}/logo.png`,
        email: "info@cheapps.cz",
        telephone: "+420732579117",
        priceRange: "Kč",
        openingHours: "Mo-Fr 09:00-18:00",
        parentOrganization: { "@id": `${SITE_URL}/#organization` },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Družstevní 523",
          addressLocality: "Štětí",
          postalCode: "411 08",
          addressCountry: "CZ",
        },
        areaServed: [
          { "@type": "AdministrativeArea", name: "Mělnicko" },
          { "@type": "City", name: "Roudnice nad Labem" },
          { "@type": "City", name: "Štětí" },
          { "@type": "City", name: "Praha" },
          { "@type": "City", name: "Mělník" },
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+420732579117",
          email: "info@cheapps.cz",
          contactType: "customer service",
          availableLanguage: ["Czech", "English"],
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: locale === "cs" ? "Digitální služby CheapApps" : "CheapApps Digital Services",
          itemListElement: [
            { "@type": "Offer", itemOffered: { "@type": "Service", name: locale === "cs" ? "Vývoj softwaru na míru" : "Custom Software Development" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: locale === "cs" ? "Vývoj webových aplikací" : "Web Application Development" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: locale === "cs" ? "Vývoj mobilních aplikací" : "Mobile App Development" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: locale === "cs" ? "Modernizace systémů a převod WordPressu do Next.js / React" : "System Modernisation & WordPress to Next.js / React Migration" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: locale === "cs" ? "Integrace AI do aplikací" : "AI Integration" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: locale === "cs" ? "Kurzy programování" : "Programming Courses" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: locale === "cs" ? "Kurzy AI a adoptování AI" : "AI Courses & AI Adoption" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: locale === "cs" ? "GEO a AEO optimalizace pro AI vyhledávání" : "GEO & AEO AI Search Optimisation" } },
          ],
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJson) }}
      />
      <LanguageLinks locale={locale} />
      <Navbar t={t} locale={locale} />
      <main>
        <Hero t={t} locale={locale} />
        <Services t={t} />
        <Portfolio t={t} locale={locale} />
        <WhyUs t={t} />
        <Education t={t} />
        <Faq t={t} />
        <Locations t={t} />
        <Contact t={t} locale={locale} />
      </main>
      <Footer t={t} />
    </>
  );
}
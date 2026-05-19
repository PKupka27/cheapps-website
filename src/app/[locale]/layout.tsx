import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";
import { getT } from "@/lib/i18n";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

interface Props {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateStaticParams() {
  return [{ locale: "cs" }, { locale: "en" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isCs = locale === "cs";

  const title = isCs
    ? "CheapApps | Vývoj softwaru & aplikací, AI & vzdělávání | Mělník"
    : "CheapApps | Software & App Development, AI & Education | Prague";

  const description = isCs
    ? "CheapApps nabízí vývoj softwaru a aplikací na míru, webové a mobilní aplikace, modernizaci systémů, integraci AI a kurzy programování. Působíme v Mělníku, Štětí, Roudnici nad Labem a Praze."
    : "CheapApps offers custom software and app development, web and mobile applications, system modernisation, AI integration, and programming courses. Based in Mělník, Štětí, Roudnice nad Labem, and Prague.";

  const keywords = isCs
    ? "vývoj softwaru, software na míru, softwarové řešení, vývoj aplikací, webové aplikace, mobilní aplikace, AI integrace, kurzy programování, Mělník, Štětí, Roudnice nad Labem, Praha, modernizace webu, vývoj webu, digitalizace, software mělník"
    : "software development, custom software, app development, web applications, mobile apps, AI integration, programming courses, Mělník, Štětí, Roudnice nad Labem, Prague, website modernization, digitalization";

  return {
    // metadataBase is required for resolving relative OG image URLs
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
      url: `https://cheapps.cz/${locale}`,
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
    // Proper BCP-47 hreflang tags including x-default
    alternates: {
      canonical: `https://cheapps.cz/${locale}`,
      languages: {
        "cs-CZ": "https://cheapps.cz/cs",
        "en-US": "https://cheapps.cz/en",
        "x-default": "https://cheapps.cz/cs",
      },
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  return (
    <html lang={locale} className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon-48.png" type="image/png" sizes="48x48" />
        <link rel="icon" href="/logo-bw.png" type="image/png" sizes="any" />
        <link rel="apple-touch-icon" href="/logo-bw.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["LocalBusiness", "ProfessionalService"],
              name: "CheapApps",
              description:
                locale === "cs"
                  ? "Vývoj softwaru a aplikací na míru, webové a mobilní aplikace, AI integrace, GEO/AEO optimalizace a vzdělávání v programování. Cenově přívětivé softwarové řešení v okolí Mělníka a Prahy."
                  : "Custom software and app development, web and mobile applications, AI integration, GEO/AEO optimisation, and programming education. Affordable software solutions near Mělník and Prague.",
              url: "https://cheapps.cz",
              email: "info@cheapps.cz",
              telephone: "+420732579117",
              priceRange: "Kč",
              openingHours: "Mo-Fr 09:00-18:00",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Mělník",
                addressRegion: "Středočeský kraj",
                addressCountry: "CZ",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: "50.3505",
                longitude: "14.4815",
              },
              areaServed: [
                { "@type": "City", name: "Mělník" },
                { "@type": "City", name: "Štětí" },
                { "@type": "City", name: "Roudnice nad Labem" },
                { "@type": "City", name: "Praha" },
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
            }),
          }}
        />
      </head>
      <body className="bg-white text-gray-900">{children}</body>
    </html>
  );
}

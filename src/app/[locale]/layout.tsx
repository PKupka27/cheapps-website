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
    ? "CheapApps | Vývoj aplikací, AI & vzdělávání | Mělník"
    : "CheapApps | App Development, AI & Education | Prague";

  const description = isCs
    ? "CheapApps nabízí vývoj webových a mobilních aplikací, modernizaci systémů, integraci AI a kurzy programování. Působíme v Mělníku, Štětí, Roudnici nad Labem a Praze."
    : "CheapApps offers web and mobile app development, system modernisation, AI integration, and programming courses. Based in Mělník, Štětí, Roudnice nad Labem, and Prague.";

  const keywords = isCs
    ? "vývoj aplikací, webové aplikace, mobilní aplikace, AI integrace, kurzy programování, Mělník, Štětí, Roudnice nad Labem, Praha, modernizace webu, vývoj webu, digitalizace"
    : "app development, web applications, mobile apps, AI integration, programming courses, Mělník, Štětí, Roudnice nad Labem, Prague, website modernization, digitalization";

  return {
    // metadataBase is required for resolving relative OG image URLs
    metadataBase: new URL("https://cheapapps.cz"),
    title: {
      default: title,
      template: "%s | CheapApps",
    },
    description,
    keywords,
    authors: [{ name: "CheapApps", url: "https://cheapapps.cz" }],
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
      url: `https://cheapapps.cz/${locale}`,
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
      canonical: `https://cheapapps.cz/${locale}`,
      languages: {
        "cs-CZ": "https://cheapapps.cz/cs",
        "en-US": "https://cheapapps.cz/en",
        "x-default": "https://cheapapps.cz/cs",
      },
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  return (
    <html lang={locale} className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["LocalBusiness", "ProfessionalService"],
              name: "CheapApps",
              description:
                locale === "cs"
                  ? "Vývoj webových a mobilních aplikací, AI integrace, GEO/AEO optimalizace a vzdělávání v programování. Cenově přívětivé digitální služby v okolí Mělníka a Prahy."
                  : "Web and mobile app development, AI integration, GEO/AEO optimisation, and programming education. Affordable digital services near Mělník and Prague.",
              url: "https://cheapapps.cz",
              email: "info@cheapapps.cz",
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
                email: "info@cheapapps.cz",
                contactType: "customer service",
                availableLanguage: ["Czech", "English"],
              },
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: locale === "cs" ? "Digitální služby CheapApps" : "CheapApps Digital Services",
                itemListElement: [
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

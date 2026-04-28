import { getT } from "@/lib/i18n";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import Education from "@/components/Education";
import Faq from "@/components/Faq";
import Locations from "@/components/Locations";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

interface Props {
  params: Promise<{ locale: string }>;
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  const t = getT(locale);

  return (
    <>
      <Navbar t={t} locale={locale} />
      <main>
        <Hero t={t} locale={locale} />
        <Services t={t} />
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

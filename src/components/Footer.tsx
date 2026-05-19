import type { Translations } from "@/lib/i18n";
import CheappsCredit from "./CheappsCredit";

interface FooterProps {
  t: Translations;
}

export default function Footer({ t }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="mb-3">
              {/* Transparent PNG — invert makes black marks white on dark footer */}
              <img
                src="/cheapps-logo.png"
                alt="iCheapps"
                className="h-7 w-auto invert"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">{t.footer.tagline}</p>
            <p className="text-gray-500 text-xs mt-3">
              Mělník · Štětí · Roudnice · Praha
            </p>
          </div>

          {/* Services */}
          <div>
            <div className="font-semibold text-sm uppercase tracking-wider text-gray-400 mb-4">
              {t.footer.services}
            </div>
            <ul className="space-y-2.5">
              {t.services.items.slice(0, 4).map((item) => (
                <li key={item.title}>
                  <a
                    href="#services"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Education */}
          <div>
            <div className="font-semibold text-sm uppercase tracking-wider text-gray-400 mb-4">
              {t.footer.education}
            </div>
            <ul className="space-y-2.5">
              {t.education.courses.map((c) => (
                <li key={c.title}>
                  <a
                    href="#education"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {c.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <div className="font-semibold text-sm uppercase tracking-wider text-gray-400 mb-4">
              {t.footer.company}
            </div>
            <ul className="space-y-2.5">
              <li>
                <a href="#about" className="text-sm text-gray-400 hover:text-white transition-colors">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="#locations" className="text-sm text-gray-400 hover:text-white transition-colors">
                  {t.nav.locations}
                </a>
              </li>
              <li>
                <a href="#contact" className="text-sm text-gray-400 hover:text-white transition-colors">
                  {t.nav.contact}
                </a>
              </li>
              <li>
                <a href="mailto:info@cheapps.cz" className="text-sm text-gray-400 hover:text-white transition-colors">
                  info@cheapps.cz
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {year} CheapApps. {t.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <CheappsCredit variant="dark" />
            <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">
              {t.footer.privacy}
            </a>
            <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">
              {t.footer.terms}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

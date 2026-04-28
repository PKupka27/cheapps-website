"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import type { Translations } from "@/lib/i18n";

interface NavbarProps {
  t: Translations;
  locale: string;
}

export default function Navbar({ t, locale }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const otherLocale = locale === "cs" ? "en" : "cs";

  function switchLocale() {
    // Replace the locale segment at the start of the path: /cs/... → /en/...
    const newPath = pathname.replace(/^\/(cs|en)/, `/${otherLocale}`);
    // Persist preference in a cookie so the middleware remembers it
    document.cookie = `locale=${otherLocale};path=/;max-age=31536000;SameSite=Lax`;
    router.push(newPath);
    router.refresh();
  }

  const navLinks = [
    { href: "#services", label: t.nav.services },
    { href: "#education", label: t.nav.education },
    { href: "#about", label: t.nav.about },
    { href: "#faq", label: t.nav.faqNav },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white text-sm font-black">
            C
          </span>
          <span className={scrolled ? "text-gray-900" : "text-white"}>
            Cheap<span className="text-brand-500">Apps</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-brand-500 ${
                scrolled ? "text-gray-700" : "text-white/90"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {/* Language switcher */}
          <button
            onClick={switchLocale}
            className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors ${
              scrolled
                ? "border-gray-200 text-gray-600 hover:border-brand-400 hover:text-brand-600"
                : "border-white/30 text-white/80 hover:border-white hover:text-white"
            }`}
          >
            {otherLocale.toUpperCase()}
          </button>
          <a
            href="#contact"
            className="text-sm font-semibold px-5 py-2 rounded-full bg-brand-600 text-white hover:bg-brand-700 transition-colors"
          >
            {t.nav.contact}
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className={`md:hidden p-2 ${scrolled ? "text-gray-700" : "text-white"}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 shadow-lg">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 flex gap-2">
              <button
                onClick={switchLocale}
                className="flex-1 text-sm font-semibold py-2 rounded-lg border border-gray-200 text-gray-600 hover:border-brand-400 hover:text-brand-600 transition-colors"
              >
                {otherLocale.toUpperCase()}
              </button>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="flex-1 text-center text-sm font-semibold py-2 rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors"
              >
                {t.nav.contact}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

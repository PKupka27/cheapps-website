"use client";

import { useState, useRef } from "react";
import type { Translations } from "@/lib/i18n";
import { IconMail, IconPhone } from "./Icons";

interface ContactProps {
  t: Translations;
  locale: string;
}

export default function Contact({ t, locale }: ContactProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      subject: (form.elements.namedItem("subject") as HTMLSelectElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
      locale,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const json = await res.json();
        throw new Error(json.error || "Unknown error");
      }

      setStatus("sent");
      formRef.current?.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Chyba odesílání");
    }
  }

  const isCs = locale === "cs";

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-100 text-brand-700 text-sm font-semibold mb-4">
            {t.nav.contact}
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
            {t.contact.title}
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact info sidebar */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center mb-4">
                <IconMail className="w-5 h-5 text-brand-600" />
              </div>
              <div className="text-xs text-gray-400 uppercase tracking-wider mb-1 font-semibold">
                {t.contact.emailLabel}
              </div>
              <a
                href="mailto:info@cheapapps.cz"
                className="font-semibold text-gray-900 hover:text-brand-600 transition-colors"
              >
                info@cheapapps.cz
              </a>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center mb-4">
                <IconPhone className="w-5 h-5 text-brand-600" />
              </div>
              <div className="text-xs text-gray-400 uppercase tracking-wider mb-1 font-semibold">
                {t.contact.phone}
              </div>
              <a
                href="tel:+420732579117"
                className="font-semibold text-gray-900 hover:text-brand-600 transition-colors"
              >
                +420 732 579 117
              </a>
            </div>

            <div className="bg-gradient-to-br from-brand-600 to-brand-800 rounded-2xl p-6 text-white">
              <div className="text-lg font-bold mb-2">CheapApps</div>
              <div className="text-brand-200 text-sm mb-4">Mělník, Czech Republic</div>
              <div className="text-sm text-brand-100 leading-relaxed">
                Mělník · Štětí<br />Roudnice nad Labem · Praha
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
            {status === "sent" ? (
              <div className="flex flex-col items-center justify-center h-full gap-4 py-12">
                <div className="w-16 h-16 rounded-full bg-accent-500/10 flex items-center justify-center">
                  <svg className="w-8 h-8 text-accent-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <polyline points="20 6 9 17 4 12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  {isCs ? "Zpráva odeslána!" : "Message sent!"}
                </h3>
                <p className="text-gray-500 text-center">
                  {isCs ? "Odpovíme vám do 24 hodin." : "We'll get back to you within 24 hours."}
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="text-brand-600 font-semibold text-sm hover:underline"
                >
                  {isCs ? "Odeslat další" : "Send another"}
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      {t.contact.name} *
                    </label>
                    <input
                      name="name"
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition text-sm"
                      placeholder={t.contact.name}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      {t.contact.email} *
                    </label>
                    <input
                      name="email"
                      type="email"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition text-sm"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    {t.contact.subject}
                  </label>
                  <select
                    name="subject"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition text-sm bg-white"
                  >
                    {t.contact.subjectOptions.map((opt) => (
                      <option key={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    {t.contact.message} *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition text-sm resize-none"
                    placeholder={
                      isCs
                        ? "Popište nám váš projekt nebo zájem o kurzy..."
                        : "Tell us about your project or course interest..."
                    }
                  />
                </div>

                {status === "error" && (
                  <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                    <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <circle cx="12" cy="12" r="10" strokeWidth="1.5" />
                      <line x1="12" y1="8" x2="12" y2="12" strokeWidth="2" strokeLinecap="round" />
                      <line x1="12" y1="16" x2="12.01" y2="16" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    {errorMsg || (isCs ? "Nepodařilo se odeslat. Zkuste to znovu." : "Failed to send. Please try again.")}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full py-3.5 rounded-xl bg-brand-600 text-white font-semibold hover:bg-brand-700 transition-all hover:shadow-lg hover:shadow-brand-500/30 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {status === "sending" ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      {isCs ? "Odesílám..." : "Sending..."}
                    </>
                  ) : (
                    t.contact.send
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

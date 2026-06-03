import type { Translations } from "@/lib/i18n";
import { IconCheck } from "./Icons";

interface WhyUsProps {
  t: Translations;
}

export default function WhyUs({ t }: WhyUsProps) {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-100 text-brand-700 text-sm font-semibold mb-4">
              {t.whyUs.title}
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4 leading-tight">
              {t.whyUs.title}
            </h2>
            <p className="text-lg text-gray-500 mb-8">{t.whyUs.subtitle}</p>

            <div className="space-y-5">
              {t.whyUs.items.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-accent-500 flex items-center justify-center">
                    <IconCheck className="w-3.5 h-3.5 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">{item.title}</div>
                    <div className="text-gray-500 text-sm mt-0.5">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: visual card stack */}
          <div className="relative flex justify-center">
            {/* Background card */}
            <div className="absolute inset-0 top-8 left-8 bg-brand-100 rounded-3xl" />

            {/* Main card */}
            <div className="relative bg-gradient-to-br from-brand-600 to-brand-800 rounded-3xl p-8 text-white w-full max-w-sm shadow-2xl">
              <div className="text-5xl font-black mb-2">CheapApps</div>
              <div className="text-brand-200 text-sm mb-8">
                Development · AI · Education
              </div>

              {/* Tech stack */}
              <div>
                <div className="text-xs text-brand-200 font-semibold uppercase tracking-widest mb-3">
                  Tech stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Java Spring Boot",
                    "Next.js",
                    "React",
                    "Angular",
                    "MongoDB",
                    "PostgreSQL",
                    "GraphQL",
                    "AWS Cloud",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full bg-white/15 text-white text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Locations badge */}
              <div className="mt-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-xs text-white/80">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-400" />
                Mělník · Štětí · Roudnice · Praha
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

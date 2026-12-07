import type { Translations } from "@/lib/i18n";
import { IconMapPin } from "./Icons";

interface LocationsProps {
  t: Translations;
}

const cityEmoji: Record<string, string> = {
  "Mělník": "🏙️",
  "Štětí": "🌿",
  "Roudnice nad Labem": "🌊",
  "Praha": "🗼",
  Prague: "🗼",
};

export default function Locations({ t }: LocationsProps) {
  return (
    <section id="locations" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-100 text-brand-700 text-sm font-semibold mb-4">
            {t.nav.locations}
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
            {t.locations.title}
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            {t.locations.subtitle}
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {t.locations.items.map((loc) => (
            <div
              key={loc.city}
              className="group bg-gray-50 rounded-2xl p-6 hover:bg-brand-600 transition-all duration-300 cursor-default"
            >
              <div className="text-3xl mb-3">{cityEmoji[loc.city] ?? "📍"}</div>
              <div className="flex items-center gap-1.5 mb-2">
                <IconMapPin className="w-4 h-4 text-brand-500 group-hover:text-brand-200 transition-colors" />
                <span className="font-bold text-gray-900 group-hover:text-white transition-colors">
                  {loc.city}
                </span>
              </div>
              <p className="text-sm text-gray-500 group-hover:text-brand-100 transition-colors leading-relaxed">
                {loc.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Map placeholder */}
        <div className="relative rounded-3xl overflow-hidden bg-brand-50 border border-brand-100 h-64 flex items-center justify-center">
          <div className="text-center">
            <IconMapPin className="w-10 h-10 text-brand-400 mx-auto mb-3" />
            <p className="text-brand-600 font-semibold">Střední Čechy & Praha</p>
            <p className="text-sm text-brand-400 mt-1">Štětí · Mělník · Roudnice nad Labem · Praha</p>
          </div>
          {/* Decorative dots */}
          <div className="absolute top-8 left-1/4 w-3 h-3 rounded-full bg-brand-500 shadow-lg shadow-brand-500/50" />
          <div className="absolute top-16 left-1/3 w-3 h-3 rounded-full bg-brand-500 shadow-lg shadow-brand-500/50" />
          <div className="absolute bottom-12 left-2/5 w-3 h-3 rounded-full bg-brand-500 shadow-lg shadow-brand-500/50" />
          <div className="absolute top-10 right-1/4 w-4 h-4 rounded-full bg-accent-500 shadow-lg shadow-accent-500/50" />
        </div>
      </div>
    </section>
  );
}

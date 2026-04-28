import type { Translations } from "@/lib/i18n";

interface HeroProps {
  t: Translations;
  locale: string;
}

export default function Hero({ t, locale }: HeroProps) {
  const lines = t.hero.title.split("\n");

  const stats = [
    { value: "20+", label: locale === "cs" ? "projektů" : "projects" },
    { value: "10+", label: locale === "cs" ? "let praxe" : "years XP" },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-900 via-brand-800 to-slate-900" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: [
            "radial-gradient(ellipse at 20% 50%, #4f46e5 0%, transparent 50%)",
            "radial-gradient(ellipse at 80% 20%, #059669 0%, transparent 40%)",
            "radial-gradient(ellipse at 60% 80%, #7c3aed 0%, transparent 40%)",
          ].join(","),
        }}
      />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: [
            "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px)",
            "linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
          ].join(","),
          backgroundSize: "60px 60px",
        }}
      />

      {/* Ambient blobs */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-accent-500/10 blur-3xl animate-pulse" />
      <div
        className="absolute bottom-1/3 left-20 w-96 h-96 rounded-full bg-brand-500/10 blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/80 text-sm font-medium mb-8 backdrop-blur-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-accent-400 animate-pulse" />
          {t.hero.badge}
        </div>

        {/* Heading */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 tracking-tight">
          {lines.map((line, i) =>
            i === 1 ? (
              <span
                key={i}
                className="block bg-gradient-to-r from-accent-400 via-brand-300 to-accent-400 bg-clip-text text-transparent"
              >
                {line}
              </span>
            ) : (
              <span key={i} className="block">
                {line}
              </span>
            )
          )}
        </h1>

        {/* Slogan */}
        <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-sm mb-6">
          <span className="text-accent-400 font-black text-lg">💸</span>
          <span className="text-white font-semibold text-sm sm:text-base">
            {t.hero.slogan}
          </span>
        </div>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
          {t.hero.subtitle}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#services"
            className="px-8 py-4 rounded-full bg-brand-600 text-white font-semibold text-base hover:bg-brand-500 transition-all hover:scale-105 hover:shadow-xl hover:shadow-brand-500/30"
          >
            {t.hero.cta}
          </a>
          <a
            href="#contact"
            className="px-8 py-4 rounded-full border border-white/30 text-white font-semibold text-base hover:bg-white/10 transition-all backdrop-blur-sm"
          >
            {t.hero.ctaContact}
          </a>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 gap-8 max-w-xs mx-auto">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-black text-white">{s.value}</div>
              <div className="text-sm text-white/50 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-0.5 h-8 bg-gradient-to-b from-white/30 to-transparent animate-bounce" />
      </div>
    </section>
  );
}

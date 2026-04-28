import type { Translations } from "@/lib/i18n";

interface EducationProps {
  t: Translations;
}

const levelColors: Record<string, string> = {
  // Czech keys
  "Začátečníci": "bg-emerald-100 text-emerald-700",
  "Střední úroveň": "bg-blue-100 text-blue-700",
  "Pro firmy & školy": "bg-violet-100 text-violet-700",
  "Pro každého": "bg-orange-100 text-orange-700",
  // English keys
  Beginners: "bg-emerald-100 text-emerald-700",
  Intermediate: "bg-blue-100 text-blue-700",
  "Companies & Schools": "bg-violet-100 text-violet-700",
  Everyone: "bg-orange-100 text-orange-700",
};

const tagColors = [
  "bg-gray-100 text-gray-600",
  "bg-brand-100 text-brand-700",
  "bg-accent-500/10 text-accent-600",
];

export default function Education({ t }: EducationProps) {
  return (
    <section id="education" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-100 text-brand-700 text-sm font-semibold mb-4">
            {t.nav.education}
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
            {t.education.title}
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            {t.education.subtitle}
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 gap-6 mb-12">
          {t.education.courses.map((course) => (
            <div
              key={course.title}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="mb-4">
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    levelColors[course.level] ?? "bg-gray-100 text-gray-600"
                  }`}
                >
                  {course.level}
                </span>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">{course.desc}</p>

              <div className="flex flex-wrap gap-2">
                {course.tags.map((tag, i) => (
                  <span
                    key={tag}
                    className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                      tagColors[i % tagColors.length]
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-brand-600 text-white font-semibold hover:bg-brand-700 transition-all hover:scale-105 hover:shadow-lg hover:shadow-brand-500/30"
          >
            {t.education.cta}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

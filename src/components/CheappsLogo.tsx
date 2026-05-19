interface Props {
  /** Tailwind text-color class — colour is shared between icon and text via currentColor */
  className?: string;
  /** Height of the icon mark; text scales accordingly */
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: { svg: "h-6", text: "text-lg" },
  md: { svg: "h-8", text: "text-xl" },
  lg: { svg: "h-10", text: "text-2xl" },
};

/**
 * CheapApps logotype — the "iC" mark (person-arrow + pac-man) followed by "heapps".
 * Pass a Tailwind text-color class via `className` to tint both elements at once.
 *
 * @example
 * // White on dark background
 * <CheappsLogo className="text-white" />
 *
 * // Dark slate on white background
 * <CheappsLogo className="text-gray-800" size="lg" />
 */
export default function CheappsLogo({ className = "", size = "md" }: Props) {
  const s = sizeMap[size];

  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`}>
      {/*
       * SVG viewBox: 49 × 36 units
       *
       * "i" mark  — person-arrow motif
       *   dot   : circle  cx=9   cy=6   r=4
       *   stem  : rect    x=7.5  y=12   w=3  h=13  rx=1.5
       *   arrow : triangle M4 24 → M14 24 → tip (9,33)
       *
       * "C" mark  — pac-man motif
       *   body  : arc centre=(32,18) r=15, mouth opening ±28° on right side
       *   eye   : evenodd sub-path punches a transparent hole at (28.5,11.5) r=3
       *           (hole always reveals the background, works on any bg colour)
       */}
      <svg
        viewBox="0 0 49 36"
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        className={`${s.svg} w-auto`}
        aria-hidden="true"
      >
        {/* ── i : dot ── */}
        <circle cx="9" cy="6" r="4" />

        {/* ── i : stem ── */}
        <rect x="7.5" y="12" width="3" height="13" rx="1.5" />

        {/* ── i : downward arrowhead ── */}
        <path d="M4 24 L14 24 L9 33 Z" />

        {/* ── C : pac-man body with eye hole (evenodd) ── */}
        {/*  Outer arc: M center → top-lip → large counterclockwise arc → bottom-lip → Z  */}
        {/*  Inner circle: evenodd rule cuts transparent eye from the filled body          */}
        <path
          fillRule="evenodd"
          d={[
            // pac-man body
            "M32 18 L45.2 11 A15 15 0 1 0 45.2 25 Z",
            // eye hole (two half-arcs = full circle at cx=28.5 cy=11.5 r=3)
            "M31.5 11.5 A3 3 0 1 0 25.5 11.5 A3 3 0 1 0 31.5 11.5 Z",
          ].join(" ")}
        />
      </svg>

      {/* "heapps" word-mark */}
      <span className={`${s.text} font-extrabold tracking-tight leading-none`}>
        heapps
      </span>
    </span>
  );
}

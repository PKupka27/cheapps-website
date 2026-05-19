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
       * ── "1" mark ──  (also reads as lowercase "i")
       *
       *   Concept: binary digit 1 (vs. pac-man 0) + "i" for information system
       *            + downward arrow = prices go down.
       *
       *   dot    : circle at top  →  the dot of "i" AND the round head of "1"
       *   serif  : short horizontal bar going LEFT only  →  makes it read as "1"
       *            (asymmetric — a "1" has the serif on one side, not both)
       *   stem   : vertical stroke, merges with serif at the top
       *   arrow  : narrow downward arrowhead, only slightly wider than the stem
       *            → clearly shows direction DOWN (= price goes down)
       *            → NOT a wide symmetric triangle (that would look like "↕" not "↓")
       *
       * ── "C" mark ──  (pac-man = binary digit 0)
       *
       *   body   : arc centre=(32,18) r=15, mouth opening ±28° on right side
       *   eye    : evenodd sub-path punches a transparent hole at (28.5,11.5) r=3
       *            (hole always shows the background — works on any colour)
       */}
      <svg
        viewBox="0 0 49 36"
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        className={`${s.svg} w-auto`}
        aria-hidden="true"
      >
        {/* ── 1/i : dot ── */}
        <circle cx="9" cy="5.5" r="3.8" />

        {/* ── 1/i : left serif ── short horizontal stroke going LEFT from the stem top,
             making the shape read as the digit "1" rather than a symmetric "i" or "↕" */}
        <rect x="3" y="11.5" width="7.5" height="2.5" rx="1.2" />

        {/* ── 1/i : stem ── overlaps with the serif rect above; together they form ⌐ */}
        <rect x="7.5" y="11.5" width="3" height="14" rx="0" />

        {/* ── 1/i : narrow downward arrowhead ──
             Base is only 5 units wide (vs. 10 in the old design).
             Only points DOWN — not symmetric/double-sided.  */}
        <path d="M6.5 24.5 L11.5 24.5 L9 32.5 Z" />

        {/* ── C : pac-man body with eye hole (evenodd) ── */}
        <path
          fillRule="evenodd"
          d={[
            "M32 18 L45.2 11 A15 15 0 1 0 45.2 25 Z",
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

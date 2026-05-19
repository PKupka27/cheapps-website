interface Props {
  /**
   * "dark"  — for use on dark backgrounds (e.g. dark footer, hero section)
   * "light" — for use on light backgrounds (e.g. white footer, card bottom)
   */
  variant?: "dark" | "light";
}

/**
 * "Created by CheapApps" attribution badge.
 *
 * Drop this component at the bottom of any page to credit CheapApps.
 * It is fully self-contained — just copy this file and the SVG path is
 * inline, so no image assets are required.
 *
 * @example
 * // On a dark footer
 * <CheappsCredit variant="dark" />
 *
 * // On a light footer
 * <CheappsCredit variant="light" />
 */
export default function CheappsCredit({ variant = "light" }: Props) {
  const dark = variant === "dark";

  return (
    <a
      href="https://cheapps.cz"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Created by CheapApps — cheapps.cz"
      className={[
        "inline-flex items-center gap-2 px-3 py-1.5 rounded-full border",
        "transition-all duration-200 group select-none",
        dark
          ? "border-gray-700 hover:border-gray-400 hover:bg-white/5"
          : "border-gray-200 hover:border-gray-400 hover:bg-gray-50",
      ].join(" ")}
    >
      {/* "created by" label */}
      <span
        className={`text-xs font-medium tracking-wide ${
          dark ? "text-gray-500" : "text-gray-400"
        }`}
      >
        created by
      </span>

      {/*
       * iC mark — identical SVG to CheappsLogo, kept inline so this
       * component stays copy-paste portable (no import needed).
       *
       * viewBox 49 × 36:
       *   "i" — dot cx=9 cy=6 r=4, stem rect, downward arrowhead
       *   "C" — pac-man arc + evenodd eye hole
       */}
      <svg
        viewBox="0 0 49 36"
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        className={[
          "h-3.5 w-auto transition-colors duration-200",
          dark
            ? "text-gray-400 group-hover:text-white"
            : "text-gray-500 group-hover:text-gray-900",
        ].join(" ")}
        aria-hidden="true"
      >
        {/* dot */}
        <circle cx="9" cy="5.5" r="3.8" />
        {/* left serif — asymmetric, reads as digit "1" */}
        <rect x="3" y="11.5" width="7.5" height="2.5" rx="1.2" />
        {/* stem */}
        <rect x="7.5" y="11.5" width="3" height="14" rx="0" />
        {/* narrow downward arrow — points down only, not symmetric */}
        <path d="M6.5 24.5 L11.5 24.5 L9 32.5 Z" />
        {/* pac-man C with eye hole */}
        <path
          fillRule="evenodd"
          d="M32 18 L45.2 11 A15 15 0 1 0 45.2 25 Z M31.5 11.5 A3 3 0 1 0 25.5 11.5 A3 3 0 1 0 31.5 11.5 Z"
        />
      </svg>

      {/* word-mark */}
      <span
        className={[
          "text-xs font-bold tracking-tight transition-colors duration-200",
          dark
            ? "text-gray-300 group-hover:text-white"
            : "text-gray-600 group-hover:text-gray-900",
        ].join(" ")}
      >
        cheapps.cz
      </span>
    </a>
  );
}

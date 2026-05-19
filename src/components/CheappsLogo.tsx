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
      {/* Traced directly from logo.png — viewBox 0 0 100 100 */}
      <svg
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        className={`${s.svg} w-auto`}
        aria-hidden="true"
      >
        {/* i — dot */}
        <circle cx="14" cy="24" r="8" />
        {/* i — stem */}
        <rect x="10.5" y="34" width="7" height="28" rx="3" />
        {/* i — notched ↓ arrowhead: left wing + right wing */}
        {/* stem sits in the notch between the two wings */}
        <path d="M10.5 62 L4 62 L14 84 Z" />
        <path d="M17.5 62 L24 62 L14 84 Z" />
        {/* C — pac-man with transparent eye (evenodd) */}
        <path
          fillRule="evenodd"
          d="M64 50 L93 34 A33 33 0 1 0 93 66 Z M64.5 32 A6.5 6.5 0 1 0 51.5 32 A6.5 6.5 0 1 0 64.5 32 Z"
        />
      </svg>

      {/* "heapps" word-mark */}
      <span className={`${s.text} font-extrabold tracking-tight leading-none`}>
        heapps
      </span>
    </span>
  );
}

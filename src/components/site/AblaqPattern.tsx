import { useId } from "react";

/**
 * The striped (ablaq) stonework of Homs as a faint repeating background: alternating courses of stone
 * with staggered joints, in the brand gold at very low opacity. Place it first inside a
 * `relative overflow-hidden` dark-green section and keep the content `relative` above it.
 */
export function AblaqPattern() {
  const id = useId();
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-0 size-full text-gold opacity-[0.05]">
      <defs>
        <pattern id={id} width="128" height="56" patternUnits="userSpaceOnUse">
          <rect width="128" height="28" fill="currentColor" />
          <path d="M0 0V28M64 0V28" stroke="var(--primary)" strokeWidth="2" />
          <path d="M32 28V56M96 28V56M0 56H128" stroke="currentColor" strokeWidth="2" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

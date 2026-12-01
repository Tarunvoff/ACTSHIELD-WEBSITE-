import React from "react";

interface BrandMarkProps {
  size?: number;
  variant?: "on-light" | "on-dark";
  className?: string;
}

/**
 * Architectural 3-Ribbon Monotonic Shield Mark for ActShield:
 * - Outer ribbon: Declared Root Authority
 * - Inner nested ribbon: Monotonic Sub-Agent Subset (Child ⊆ Parent)
 * - Diagonal Interceptor Slice + Core Node: Deterministic runtime barrier
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  size = 30,
  variant = "on-light",
  className = "",
}) => {
  const bg = variant === "on-light" ? "#17110c" : "#fffdf8";
  const outer = variant === "on-light" ? "#fffdf8" : "#17110c";
  const inner = "#f05a16";
  const slice = variant === "on-light" ? "#d3f35b" : "#2a45f5";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`brand-emblem ${className}`}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill={bg} />
      {/* Outer Root Authority Shield Ribbon */}
      <path
        d="M32 7.5L10.5 16V30.4C10.5 44.8 19.6 55.6 32 59C44.4 55.6 53.5 44.8 53.5 30.4V16L32 7.5ZM47.4 30.2C47.4 41.3 40.7 49.7 32 52.5C23.3 49.7 16.6 41.3 16.6 30.2V20.1L32 13.9L47.4 20.1V30.2Z"
        fill={outer}
      />
      {/* Inner Monotonic Subset Shield Ribbon */}
      <path
        d="M32 18.5L21 23V30.1C21 38.2 25.6 44.3 32 46.6C38.4 44.3 43 38.2 43 30.1V23L32 18.5ZM37.6 30C37.6 35.2 35.3 39.2 32 40.8C28.7 39.2 26.4 35.2 26.4 30V26.4L32 24L37.6 26.4V30Z"
        fill={inner}
      />
      {/* Deterministic Interceptor Cutout Channel */}
      <path
        d="M12.5 37.2L51.5 25.8"
        stroke={bg}
        strokeWidth="6.4"
        strokeLinecap="round"
      />
      {/* Active Verification Beam */}
      <path
        className="brand-emblem-beam"
        d="M14 36.8L50 26.2"
        stroke={slice}
        strokeWidth="3.2"
        strokeLinecap="round"
        pathLength={1}
      />
      <circle
        cx="32"
        cy="31.5"
        r="4.3"
        fill={slice}
        stroke={bg}
        strokeWidth="2.2"
      />
    </svg>
  );
};

import { cn } from "@/lib/utils";

interface LogoMarkProps {
  className?: string;
}

/** Icon mark: dark badge, CCTV camera glyph, cyan signal wave — echoes the brand logo. */
export function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("h-9 w-9", className)}
      role="img"
      aria-label="SS Store and Suppliers logo"
    >
      <defs>
        <linearGradient id="ssBadgeGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="oklch(0.22 0.03 245)" />
          <stop offset="100%" stopColor="oklch(0.12 0.02 250)" />
        </linearGradient>
        <linearGradient id="ssWaveGrad" x1="4" y1="0" x2="36" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="oklch(0.7 0.115 207)" />
          <stop offset="100%" stopColor="oklch(0.85 0.09 200)" />
        </linearGradient>
      </defs>

      <rect x="0.5" y="0.5" width="39" height="39" rx="10" fill="url(#ssBadgeGrad)" />
      <rect x="0.5" y="0.5" width="39" height="39" rx="10" stroke="oklch(0.4 0.06 220)" strokeOpacity="0.5" />

      {/* CCTV bullet camera */}
      <g stroke="oklch(0.96 0.01 220)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <rect x="10" y="12.5" width="15" height="9" rx="3.2" />
        <circle cx="16.7" cy="17" r="3.1" />
        <circle cx="16.7" cy="17" r="1.1" fill="oklch(0.7 0.115 207)" stroke="none" />
        <path d="M25 15.2h3.4a1.6 1.6 0 0 1 1.6 1.6v0.4a1.6 1.6 0 0 1-1.6 1.6H25" />
        <path d="M13 21.5v2.2" />
        <path d="M10.5 25.2h5" />
      </g>

      {/* Cyan signal / wave beneath the camera */}
      <path
        d="M5 29.5c2.6-2.4 5.2-2.4 7.8 0s5.2 2.4 7.8 0 5.2-2.4 7.8 0 5.2 2.4 7.6 0.3"
        stroke="url(#ssWaveGrad)"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M5 33.2c2.6-2.4 5.2-2.4 7.8 0s5.2 2.4 7.8 0 5.2-2.4 7.8 0 5.2 2.4 7.6 0.3"
        stroke="oklch(0.5 0.11 229)"
        strokeOpacity="0.55"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

interface LogoProps {
  className?: string;
  markClassName?: string;
  wordmarkClassName?: string;
  invert?: boolean;
}

/** Full lockup: icon mark + two-tone wordmark, matching the brand identity. */
export function Logo({ className, markClassName, wordmarkClassName, invert = false }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <LogoMark className={markClassName} />
      <span
        className={cn(
          "font-heading font-bold leading-tight tracking-tight",
          wordmarkClassName ?? "text-lg",
        )}
      >
        <span className={invert ? "text-white" : "text-foreground"}>SS Store </span>
        <span className="text-brand-500">&amp; Suppliers</span>
      </span>
    </div>
  );
}

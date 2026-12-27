import Link from "next/link";
import { siteConfig } from "@/lib/site";

type LogoProps = {
  variant?: "dark" | "light";
  href?: string;
  className?: string;
};

type MarkProps = {
  variant: "dark" | "light";
  size: number;
};

/** Build Sheet mark — ink plate, paper rivets, vermillion pin. Used by the default light theme. */
function BuildSheetMark({ variant, size }: MarkProps) {
  const plate = variant === "dark" ? "#11110F" : "#F4F3EE";
  const rivet = variant === "dark" ? "#F4F3EE" : "#151513";

  return (
    <svg
      className="logo__mark logo__mark--build"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="1" y="1" width="30" height="30" rx="5.5" fill={plate} />
      <circle cx="9.6" cy="9.6" r="2.15" fill={rivet} />
      <circle cx="22.4" cy="9.6" r="2.15" fill={rivet} />
      <circle cx="9.6" cy="22.4" r="2.15" fill={rivet} />
      <circle cx="22.4" cy="22.4" r="2.15" fill={rivet} />
      <circle cx="16" cy="16" r="3.6" fill="#D93A10" />
    </svg>
  );
}

/** Prismatic Obsidian mark — spectral bezel, obsidian plate, ice-cyan pin. Used by the dark theme. */
function PrismaticMark({ variant, size }: MarkProps) {
  const gradientId = `rivet-plate-${variant}`;

  return (
    <svg
      className="logo__mark logo__mark--prism"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradientId} x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5EE7FF" />
          <stop offset="0.36" stopColor="#5B7CFF" />
          <stop offset="0.68" stopColor="#9D6BFF" />
          <stop offset="1" stopColor="#FF5FD2" />
        </linearGradient>
      </defs>
      <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="9.5" fill={`url(#${gradientId})`} />
      <rect x="2.5" y="2.5" width="27" height="27" rx="7.8" fill="#07080C" />
      <circle cx="9.9" cy="9.9" r="2" fill="#F3F5FA" />
      <circle cx="22.1" cy="9.9" r="2" fill="#F3F5FA" />
      <circle cx="9.9" cy="22.1" r="2" fill="#F3F5FA" />
      <circle cx="22.1" cy="22.1" r="2" fill="#F3F5FA" />
      <circle cx="16" cy="16" r="3.2" fill="#8CEBFF" />
    </svg>
  );
}

export function Logo({ variant = "dark", href = "/", className = "" }: LogoProps) {
  return (
    <Link
      href={href}
      className={`logo logo--${variant} ${className}`.trim()}
      aria-label={`${siteConfig.name} ${siteConfig.brandLine} — home`}
    >
      <BuildSheetMark variant={variant} size={30} />
      <PrismaticMark variant={variant} size={34} />
      <span className="logo__lock" aria-hidden="true">
        <span className="logo__word">
          Rivet Studio<span className="logo__dot">.</span>
        </span>
        <span className="logo__by">{siteConfig.brandLine}</span>
      </span>
    </Link>
  );
}

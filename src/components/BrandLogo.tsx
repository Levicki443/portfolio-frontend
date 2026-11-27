import React from "react";

interface BrandLogoProps {
  showSubtitle?: boolean;
  size?: "sm" | "md";
}

/**
 * Emblème et identité visuelle officielle de OUATTARA ALI.
 * Utilise exclusivement les jetons du design system (aucune couleur codée en dur).
 */
export function BrandLogo({
  showSubtitle = true,
  size = "md",
}: BrandLogoProps) {
  const isSmall = size === "sm";

  return (
    <div className="inline-flex items-center gap-3 select-none">
      {/* Emblème vectoriel géométrique OA */}
      <div
        className={`relative flex items-center justify-center rounded-xl bg-gradient-to-br from-electric via-electric-hover to-electric-dark text-white border border-border-highlight shadow-glow group-hover:shadow-glow-lg group-hover:scale-105 transition-all duration-150 shrink-0 ${
          isSmall ? "w-9 h-9" : "w-11 h-11"
        }`}
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={isSmall ? "w-5 h-5" : "w-6 h-6"}
        >
          {/* Lettre O géométrique */}
          <rect
            x="4.5"
            y="9"
            width="11.5"
            height="18"
            rx="5.75"
            stroke="currentColor"
            strokeWidth="2.6"
          />
          {/* Lettre A architecturale */}
          <path
            d="M19.5 27L24.75 9.5C24.95 8.85 25.85 8.85 26.05 9.5L31.5 27"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21.4 21.5H29.6"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Point d'accentuation technologique */}
          <circle cx="31.5" cy="8.5" r="2" fill="currentColor" className="text-electric-light" />
        </svg>
      </div>

      {/* Bloc typographique hiérarchisé */}
      <div className="flex flex-col leading-tight">
        <div className="flex items-center gap-1.5">
          <span
            className={`font-extrabold tracking-wide text-content-primary group-hover:text-electric transition-colors duration-150 ${
              isSmall ? "text-base sm:text-lg" : "text-base sm:text-xl"
            }`}
          >
            OUATTARA&nbsp;ALI
          </span>
          <span
            className="w-1.5 h-1.5 rounded-full bg-electric shrink-0"
            aria-hidden="true"
          />
        </div>

        {showSubtitle && (
          <span className="text-[11px] sm:text-xs font-medium tracking-wide text-content-muted mt-0.5 hidden sm:inline-block">
            Développeur Web &bull; Entrepreneur
          </span>
        )}
      </div>
    </div>
  );
}

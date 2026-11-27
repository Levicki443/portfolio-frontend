import React from "react";

interface SectionTitleProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

/**
 * En-tête de section standardisé conforme à la charte Technologie Premium.
 */
export function SectionTitle({
  badge,
  title,
  subtitle,
  align = "left",
  className = "",
}: SectionTitleProps) {
  const isCenter = align === "center";

  return (
    <div
      className={`mb-12 ${
        isCenter ? "text-center max-w-2xl mx-auto" : "max-w-2xl"
      } ${className}`}
    >
      {badge && (
        <div
          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase border border-border-highlight bg-electric-soft text-electric mb-3 ${
            isCenter ? "mx-auto" : ""
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-electric animate-pulse" />
          {badge}
        </div>
      )}

      <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-content-primary">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-content-secondary leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}


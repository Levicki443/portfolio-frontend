"use client";

import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

interface ThemeToggleProps {
  className?: string;
}

/**
 * Bouton de basculement entre le mode clair et le mode sombre.
 * Aucune couleur codée en dur.
 */
export function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const { theme, toggleTheme, isMounted } = useTheme();

  if (!isMounted) {
    return (
      <div
        className={`w-10 h-10 rounded-full border border-border-subtle bg-surface-secondary ${className}`}
        aria-hidden="true"
      />
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        isDark ? "Activer le mode clair" : "Activer le mode sombre"
      }
      className={`relative inline-flex items-center justify-center w-10 h-10 rounded-xl border border-border-subtle bg-surface-card hover:bg-surface-cardHover hover:border-electric transition-all duration-200 text-content-primary hover:text-electric focus:outline-none focus:ring-2 focus:ring-electric ${className}`}
    >
      {isDark ? (
        <Sun className="w-5 h-5 transition-transform duration-300 hover:rotate-45" />
      ) : (
        <Moon className="w-5 h-5 transition-transform duration-300 hover:-rotate-12" />
      )}
    </button>
  );
}


"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { BrandLogo } from "./BrandLogo";
import { profileData } from "@/data/profile";
import { buildWhatsAppLink } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/services", label: "Services" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/competences", label: "Compétences" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const contactWhatsAppUrl = buildWhatsAppLink(
    profileData.contact.whatsappNumber,
    profileData.contact.whatsappDefaultMessage
  );

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border-subtle bg-surface-primary/85 backdrop-blur-md transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Identité / Logo */}
        <Link
          href="/"
          prefetch={true}
          className="group focus:outline-none active:scale-[0.98] transition-transform duration-150"
        >
          <BrandLogo showSubtitle={true} size="md" />
        </Link>

        {/* Navigation Desktop */}
        <nav
          className="hidden md:flex items-center gap-1 lg:gap-2"
          aria-label="Navigation principale"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={true}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 active:scale-95 ${
                  isActive
                    ? "text-electric bg-electric-soft font-semibold"
                    : "text-content-secondary hover:text-content-primary hover:bg-surface-secondary"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions & Thème */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <a
            href={contactWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-electric hover:bg-electric-hover text-white shadow-glow transition-all duration-150 hover:shadow-glow-lg active:scale-95"
          >
            <span>Me contacter</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Bouton Hamburger Mobile */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            className="p-2 rounded-xl border border-border-subtle bg-surface-card text-content-primary hover:text-electric focus:outline-none transition-transform duration-150 active:scale-95"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Menu Déroulant Mobile */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-border-subtle bg-surface-secondary px-4 pt-3 pb-6 space-y-2 animate-fade-in">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={true}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-150 active:scale-[0.98] ${
                  isActive
                    ? "bg-electric-soft text-electric font-semibold"
                    : "text-content-secondary hover:text-content-primary hover:bg-surface-tertiary"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-3 border-t border-border-subtle">
            <a
              href={contactWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-electric text-white shadow-glow transition-transform duration-150 active:scale-[0.98]"
            >
              <span>Me contacter via WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}


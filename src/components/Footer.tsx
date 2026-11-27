import React from "react";
import Link from "next/link";
import { Mail, MessageCircle, ArrowUpRight, MapPin } from "lucide-react";
import { profileData } from "@/data/profile";
import { buildWhatsAppLink } from "@/lib/utils";
import { BrandLogo } from "./BrandLogo";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/services", label: "Services" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/competences", label: "Compétences" },
  { href: "/formation", label: "Formation" },
  { href: "/objectifs", label: "Objectifs" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppLink(
    profileData.contact.whatsappNumber,
    profileData.contact.whatsappDefaultMessage
  );

  return (
    <footer className="w-full border-t border-border-subtle bg-surface-secondary/70 backdrop-blur-sm mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
          {/* Identité & Signature */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-block group focus:outline-none">
              <BrandLogo showSubtitle={false} size="sm" />
            </Link>

            <p className="text-xs sm:text-sm text-content-secondary max-w-md italic border-l-2 border-electric pl-3">
              « {profileData.signature} »
            </p>

            <p className="text-xs sm:text-sm text-content-muted max-w-md leading-relaxed">
              {profileData.shortBio}
            </p>
          </div>

          {/* Navigation : Grille responsive 2 colonnes sur mobile */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-content-primary">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium bg-surface-card md:bg-transparent border border-border-subtle md:border-transparent text-content-secondary hover:text-electric hover:bg-surface-card transition-all"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-electric shrink-0 opacity-60 md:opacity-100" />
                    <span className="truncate">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Direct sous forme de cartes tactiles */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-content-primary">
              Contact & Disponibilité
            </h3>
            <p className="text-xs sm:text-sm text-content-secondary flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-electric shrink-0" />
              <span>{profileData.location.display}</span>
            </p>

            <div className="space-y-2.5 pt-1">
              {/* Carte tactile E-mail */}
              <a
                href={`mailto:${profileData.contact.email}`}
                className="flex items-center justify-between p-3 rounded-xl bg-surface-card border border-border-subtle hover:border-electric text-xs sm:text-sm text-content-secondary hover:text-electric transition-all group"
              >
                <div className="flex items-center gap-2.5 truncate">
                  <div className="w-8 h-8 rounded-lg bg-electric-soft text-electric flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="truncate font-medium">{profileData.contact.email}</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-content-muted group-hover:text-electric shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* Carte tactile WhatsApp */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-surface-card border border-border-subtle hover:border-emerald-500 text-xs sm:text-sm text-content-secondary hover:text-emerald-500 transition-all group"
              >
                <div className="flex items-center gap-2.5 truncate">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col truncate text-left">
                    <span className="text-[10px] text-content-muted uppercase tracking-wider font-semibold">
                      WhatsApp direct
                    </span>
                    <span className="font-semibold text-content-primary truncate">
                      {profileData.contact.phone}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-content-muted group-hover:text-emerald-500 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Barre inférieure des droits */}
        <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-content-muted text-center sm:text-left">
          <p>
            &copy; {currentYear} {profileData.fullName}. Tous droits réservés.
          </p>
          <p>
            Conçu avec passion et rigueur professionnelle
          </p>
        </div>
      </div>
    </footer>
  );
}

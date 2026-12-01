import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Hero } from "@/sections/Hero";
import { HomeAbout } from "@/sections/HomeAbout";
import { HomeServices } from "@/sections/HomeServices";
import { HomeProjects } from "@/sections/HomeProjects";
import { HomeSkills } from "@/sections/HomeSkills";
import { SectionSeparator } from "@/components/SectionSeparator";
import { profileData } from "@/data/profile";
import { buildWhatsAppLink } from "@/lib/utils";

export default function HomePage() {
  const whatsappUrl = buildWhatsAppLink(
    profileData.contact.whatsappNumber,
    profileData.contact.whatsappDefaultMessage
  );

  return (
    <div>
      <Hero />
      <SectionSeparator />
      <HomeAbout />
      <SectionSeparator />
      <HomeServices />
      <SectionSeparator />
      <HomeProjects />
      <SectionSeparator />
      <HomeSkills />
      <SectionSeparator />

      {/* Bannière d'appel à l'action finale */}
      <section id="contact" className="py-20 bg-surface-secondary/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold text-electric bg-electric-soft border border-border-highlight">
            Collaboration & Partenariat
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-content-primary tracking-tight">
            Vous avez un projet numérique à concrétiser ?
          </h2>

          <p className="text-base sm:text-lg text-content-secondary max-w-2xl mx-auto leading-relaxed">
            Qu&apos;il s&apos;agisse d&apos;un site web vitrine, d&apos;une boutique e-commerce, d&apos;une plateforme de gestion ou d&apos;accompagnement digital, discutons directement de vos attentes.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold bg-electric hover:bg-electric-hover text-white shadow-glow hover:shadow-glow-lg transition-all duration-150 active:scale-[0.97]"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Démarrer un échange WhatsApp</span>
            </a>

            <Link
              href="/contact"
              prefetch={true}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold bg-surface-card border border-border-subtle hover:border-electric text-content-primary hover:text-electric transition-all duration-150 active:scale-[0.97]"
            >
              <span>Voir les coordonnées complètes</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

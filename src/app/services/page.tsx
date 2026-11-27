import React from "react";
import type { Metadata } from "next";
import { servicesData } from "@/data/services";
import { ServiceCard } from "@/components/ServiceCard";
import { SectionTitle } from "@/components/SectionTitle";
import { profileData } from "@/data/profile";

export const metadata: Metadata = {
  title: "Services",
  description: `Découvrez les services professionnels proposés par ${profileData.fullName} : sites web, e-commerce, applications web et plateformes de gestion.`,
};

export default function ServicesPage() {
  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <SectionTitle
          badge="Prestations & Offres"
          title="Mes Services Professionnels"
          subtitle="Chaque service est conçu sur-mesure pour apporter une réponse technologique adaptée, pérenne et rentable à vos activités."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* Processus de collaboration */}
        <div className="mt-20 p-8 sm:p-12 rounded-3xl bg-surface-secondary border border-border-subtle">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
            <span className="text-xs font-semibold tracking-wider uppercase text-electric">
              Méthodologie
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-content-primary">
              Comment se déroule notre collaboration ?
            </h3>
            <p className="text-sm sm:text-base text-content-secondary">
              Une démarche méthodique et transparente du premier échange jusqu&apos;à la mise en ligne.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-surface-card border border-border-subtle space-y-2">
              <span className="text-2xl font-black text-electric">01</span>
              <h4 className="font-bold text-content-primary">Écoute & Cadrage</h4>
              <p className="text-xs text-content-secondary leading-relaxed">
                Analyse de votre besoin et rédaction d&apos;une proposition claire.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-surface-card border border-border-subtle space-y-2">
              <span className="text-2xl font-black text-electric">02</span>
              <h4 className="font-bold text-content-primary">Conception & Code</h4>
              <p className="text-xs text-content-secondary leading-relaxed">
                Développement soigné avec les technologies les plus modernes.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-surface-card border border-border-subtle space-y-2">
              <span className="text-2xl font-black text-electric">03</span>
              <h4 className="font-bold text-content-primary">Validation & Tests</h4>
              <p className="text-xs text-content-secondary leading-relaxed">
                Vérifications rigoureuses sur mobile, tablette et ordinateur.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-surface-card border border-border-subtle space-y-2">
              <span className="text-2xl font-black text-electric">04</span>
              <h4 className="font-bold text-content-primary">Livraison & Suivi</h4>
              <p className="text-xs text-content-secondary leading-relaxed">
                Mise en ligne, formation à la prise en main et accompagnement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


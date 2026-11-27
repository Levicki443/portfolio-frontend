import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { GraduationCap, BookOpen, Clock, ArrowRight, Building, MapPin } from "lucide-react";
import { educationData } from "@/data/profile";
import { SectionTitle } from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "Formation académique",
  description: "Parcours académique et formation en Informatique et Développement d'Applications (IDA) de OUATTARA ALI.",
};

export default function FormationPage() {
  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <SectionTitle
          badge="Cursus Académique"
          title="Formation & Études"
          subtitle="Mon socle théorique et pratique en Informatique et Développement d'Applications."
        />

        {/* Fiche Cursus IDA */}
        <div className="p-8 sm:p-10 rounded-3xl bg-surface-card border border-border-highlight shadow-glow space-y-6">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-electric-soft text-electric flex items-center justify-center">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-content-primary">
                  {educationData.domain}
                </h3>
                <span className="text-xs font-semibold text-electric uppercase tracking-wider">
                  Filière Technologique
                </span>
              </div>
            </div>

            <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-surface-tertiary text-content-secondary border border-border-subtle flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-electric" />
              <span>{educationData.statusText}</span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-border-subtle text-sm">
            <div className="p-4 rounded-xl bg-surface-secondary border border-border-subtle space-y-1">
              <span className="text-xs text-content-muted flex items-center gap-1.5">
                <Building className="w-3.5 h-3.5 text-electric" />
                Établissement
              </span>
              <p className="font-semibold text-content-primary">
                {educationData.establishment}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-surface-secondary border border-border-subtle space-y-1">
              <span className="text-xs text-content-muted flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-electric" />
                Diplôme préparé
              </span>
              <p className="font-semibold text-content-primary">
                {educationData.degree}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-surface-secondary border border-border-subtle space-y-1">
              <span className="text-xs text-content-muted flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-electric" />
                Localité
              </span>
              <p className="font-semibold text-content-primary">
                {educationData.location}
              </p>
            </div>
          </div>

          <p className="text-sm text-content-secondary leading-relaxed pt-2">
            La filière Informatique et Développement d&apos;Applications (IDA) prépare aux métiers de la conception logicielle, de l&apos;ingénierie web, de la modélisation de bases de données et de l&apos;administration système.
          </p>
        </div>

        {/* Complémentarité : Liens vers compétences */}
        <div className="p-6 rounded-2xl bg-surface-secondary border border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="font-bold text-content-primary text-base">
              Mise en application pratique
            </h4>
            <p className="text-xs text-content-muted">
              Découvrez comment ces acquis académiques s&apos;articulent avec mes compétences techniques.
            </p>
          </div>
          <Link
            href="/competences"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-surface-card border border-border-subtle hover:border-electric text-electric transition-colors"
          >
            <span>Voir les compétences</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}


import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, Target, Compass, Award, MapPin } from "lucide-react";
import { profileData } from "@/data/profile";
import { SectionTitle } from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "À propos",
  description: `Découvrez le parcours, la vision professionnelle et les engagements de ${profileData.fullName}.`,
};

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* En-tête */}
        <SectionTitle
          badge="Présentation & Parcours"
          title="À propos de moi"
          subtitle="Découvrez mon histoire, ma vision technologique et mon engagement envers l'innovation numérique."
        />

        {/* Bloc Vision Principale & Signature */}
        <div className="p-6 sm:p-10 rounded-2xl bg-surface-card border border-border-highlight shadow-glow relative overflow-hidden">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-electric mb-4">
            <Sparkles className="w-4 h-4 text-electric" />
            <span>Devise & Engagement</span>
          </div>

          <blockquote className="text-xl sm:text-2xl font-bold text-content-primary italic leading-relaxed">
            « {profileData.signature} »
          </blockquote>

          <p className="mt-4 text-sm text-content-secondary">
            Cette signature guide chacune de mes lignes de code et structure mon approche de chaque projet numérique.
          </p>
        </div>

        {/* Présentation Officielle avec Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Portrait officiel */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <div className="relative w-64 h-80 rounded-2xl p-1.5 bg-gradient-to-b from-electric/40 to-border-subtle shadow-glow overflow-hidden">
              <div className="relative w-full h-full rounded-xl overflow-hidden bg-night">
                <Image
                  src="/images/profile.jpg"
                  alt={`Portrait officiel de ${profileData.fullName}`}
                  fill
                  className="object-cover object-top"
                  sizes="256px"
                />
              </div>
            </div>
            <div className="mt-4 text-center space-y-1">
              <h4 className="font-extrabold text-content-primary text-base tracking-wide">
                OUATTARA&nbsp;ALI
              </h4>
              <p className="text-xs text-content-muted flex items-center justify-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-electric" />
                {profileData.location.display}
              </p>
            </div>
          </div>

          {/* Texte de présentation officielle */}
          <div className="lg:col-span-8 space-y-6">
            <h3 className="text-2xl font-bold text-content-primary flex items-center gap-3">
              <Compass className="w-6 h-6 text-electric" />
              <span>Présentation officielle</span>
            </h3>

            <div className="space-y-4 text-base text-content-secondary leading-relaxed bg-surface-secondary/40 p-6 sm:p-8 rounded-2xl border border-border-subtle">
              {profileData.officialBioParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Piliers Professionnels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl border border-border-subtle bg-surface-card space-y-3">
            <div className="w-10 h-10 rounded-xl bg-electric-soft text-electric flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-bold text-content-primary">Rigueur & Qualité</h4>
            <p className="text-xs sm:text-sm text-content-secondary leading-relaxed">
              Un code modulaire, typé, maintenable et conçu selon les meilleurs standards de production.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-border-subtle bg-surface-card space-y-3">
            <div className="w-10 h-10 rounded-xl bg-electric-soft text-electric flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-bold text-content-primary">Orientation Client</h4>
            <p className="text-xs sm:text-sm text-content-secondary leading-relaxed">
              Compréhension approfondie des contraintes du terrain pour proposer la solution la plus efficace.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-border-subtle bg-surface-card space-y-3">
            <div className="w-10 h-10 rounded-xl bg-electric-soft text-electric flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-bold text-content-primary">Évolution Continue</h4>
            <p className="text-xs sm:text-sm text-content-secondary leading-relaxed">
              Apprentissage constant des frameworks modernes et veille technologique permanente.
            </p>
          </div>
        </div>

        {/* Liens vers les sections complémentaires */}
        <div className="pt-8 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/formation"
            className="inline-flex items-center gap-2 text-sm font-semibold text-content-primary hover:text-electric transition-colors"
          >
            <span>Consulter mon parcours académique (Formation)</span>
            <ArrowRight className="w-4 h-4 text-electric" />
          </Link>

          <Link
            href="/objectifs"
            className="inline-flex items-center gap-2 text-sm font-semibold text-content-primary hover:text-electric transition-colors"
          >
            <span>Découvrir mes objectifs professionnels</span>
            <ArrowRight className="w-4 h-4 text-electric" />
          </Link>
        </div>
      </div>
    </div>
  );
}

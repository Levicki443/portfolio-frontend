import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Target, Rocket, CheckCircle2, ArrowRight } from "lucide-react";
import { objectivesData } from "@/data/profile";
import { SectionTitle } from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "Objectifs professionnels",
  description: "Découvrez les ambitions, la vision et les objectifs de développement de OUATTARA ALI.",
};

export default function ObjectifsPage() {
  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <SectionTitle
          badge="Vision & Perspectives"
          title="Objectifs Professionnels"
          subtitle="Une feuille de route ambitieuse et méthodique pour bâtir des compétences solides et entreprendre durablement dans la tech."
        />

        <div className="space-y-8">
          {objectivesData.map((obj, idx) => {
            const isFullStack = idx === 0;

            return (
              <div
                key={obj.title}
                className="p-8 sm:p-10 rounded-3xl bg-surface-card border border-border-subtle hover:border-electric/60 hover:shadow-glow transition-all duration-300 space-y-6"
              >
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-electric-soft text-electric flex items-center justify-center">
                      {isFullStack ? (
                        <Target className="w-6 h-6" />
                      ) : (
                        <Rocket className="w-6 h-6" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-content-primary">
                        {obj.title}
                      </h3>
                      <span className="text-xs font-semibold text-electric uppercase tracking-wider">
                        {obj.badge}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-base text-content-secondary leading-relaxed">
                  {obj.description}
                </p>

                <div className="pt-4 border-t border-border-subtle">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-content-muted mb-4">
                    Axes d&apos;action & Engagements
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {obj.pillars.map((pillar, pIdx) => (
                      <div
                        key={pIdx}
                        className="p-3.5 rounded-xl bg-surface-secondary border border-border-subtle flex items-start gap-2.5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-electric shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm text-content-primary font-medium">
                          {pillar}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Contact CTA */}
        <div className="p-8 rounded-3xl bg-surface-secondary border border-border-highlight text-center space-y-4">
          <h3 className="text-xl font-bold text-content-primary">
            Envie de participer à cette aventure ou de collaborer ?
          </h3>
          <p className="text-sm text-content-secondary max-w-lg mx-auto">
            Échangeons sur les synergies possibles et les projets innovants à développer ensemble.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-electric hover:bg-electric-hover text-white shadow-glow transition-all duration-200"
            >
              <span>Prendre contact</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}


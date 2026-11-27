import React from "react";
import type { Metadata } from "next";
import {
  Code,
  Layers,
  Database,
  Terminal,
  CheckCircle2,
  BookOpen,
  Sparkles,
} from "lucide-react";
import { skillsData } from "@/data/skills";
import { SectionTitle } from "@/components/SectionTitle";
import { SkillLevel } from "@/types";

export const metadata: Metadata = {
  title: "Compétences techniques",
  description: "Présentation transparente et fidèle des compétences techniques et outils maîtrisés par OUATTARA ALI.",
};

function getBadgeStyle(level: SkillLevel) {
  switch (level) {
    case "Maîtrise":
      return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20";
    case "En apprentissage":
      return "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20";
    case "Utilisé avec assistance":
      return "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20";
    default:
      return "bg-surface-tertiary text-content-secondary border-border-subtle";
  }
}

export default function CompetencesPage() {
  const techSkills = skillsData.filter((s) => s.category !== "Outils de développement");
  const toolSkills = skillsData.filter((s) => s.category === "Outils de développement");

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <SectionTitle
          badge="Savoir-Faire & Outils"
          title="Compétences Techniques"
          subtitle="Une présentation fidèle et transparente de mes acquis techniques, sans exagération de niveau, alignée sur mes réalisations concrètes."
        />

        {/* Note de sincérité professionnelle */}
        <div className="p-4 rounded-xl bg-surface-secondary border border-border-subtle text-xs sm:text-sm text-content-secondary flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-electric shrink-0 mt-0.5" />
          <p>
            Engagé dans une démarche d&apos;apprentissage rigoureuse, je distingue clairement les technologies que je maîtrise de celles en cours d&apos;apprentissage ou utilisées avec assistance.
          </p>
        </div>

        {/* 1. Langages & Frameworks & BDD */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-electric-soft text-electric flex items-center justify-center">
              <Code className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-content-primary">
                Technologies & Frameworks
              </h3>
              <p className="text-xs text-content-muted">
                Langages de structuration, styles et gestion de bases de données
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {techSkills.map((skill) => (
              <div
                key={skill.name}
                className="p-5 rounded-2xl bg-surface-card border border-border-subtle flex items-center justify-between hover:border-electric/50 transition-colors"
              >
                <div>
                  <h4 className="font-bold text-content-primary text-base">
                    {skill.name}
                  </h4>
                  <span className="text-xs text-content-muted">
                    {skill.category}
                  </span>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold border ${getBadgeStyle(
                    skill.level
                  )}`}
                >
                  {skill.level}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Outils de développement */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-electric-soft text-electric flex items-center justify-center">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-content-primary">
                Outils de développement & Environnement
              </h3>
              <p className="text-xs text-content-muted">
                Éditeurs, gestion de versions et assistance agentique avancée
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {toolSkills.map((tool) => (
              <div
                key={tool.name}
                className="p-5 rounded-2xl bg-surface-card border border-border-subtle flex items-center justify-between hover:border-electric/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-electric shrink-0" />
                  <span className="font-bold text-content-primary text-sm">
                    {tool.name}
                  </span>
                </div>
                <span className="text-xs font-medium text-emerald-500">
                  {tool.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


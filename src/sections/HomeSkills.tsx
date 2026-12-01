"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Code2, Terminal, CheckCircle2 } from "lucide-react";
import { skillsData } from "@/data/skills";
import { SkillLevel } from "@/types";
import { SectionTitle } from "@/components/SectionTitle";
import {
  ensureGsapRegistered,
  gsap,
  prefersReducedMotion,
} from "@/lib/gsap";

function getLevelIndicatorRatio(level: SkillLevel): number {
  switch (level) {
    case "Maîtrise":
      return 1;
    case "Utilisé avec assistance":
      return 0.68;
    case "En apprentissage":
    default:
      return 0.45;
  }
}

function getLevelBadgeClass(level: SkillLevel): string {
  switch (level) {
    case "Maîtrise":
      return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20";
    case "En apprentissage":
      return "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20";
    case "Utilisé avec assistance":
    default:
      return "bg-electric-soft text-electric border-border-highlight";
  }
}

/**
 * Section Compétences synchronisée au Scroll Scrub.
 * Respecte strictement les niveaux déclarés sans inventer de pourcentages.
 */
export function HomeSkills() {
  const sectionRef = useRef<HTMLElement>(null);

  const techSkills = skillsData.filter(
    (s) => s.category !== "Outils de développement"
  );
  const toolSkills = skillsData.filter(
    (s) => s.category === "Outils de développement"
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    ensureGsapRegistered();

    if (prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".skill-scrub-card").forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0.2, y: 20 },
          {
            opacity: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 92%",
              end: "top 68%",
              scrub: 0.5,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".skill-bar-fill").forEach((bar) => {
        const ratio = Number.parseFloat(bar.dataset.ratio || "1");
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: ratio,
            ease: "none",
            scrollTrigger: {
              trigger: bar,
              start: "top 90%",
              end: "top 65%",
              scrub: 0.6,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="competences"
      className="py-16 sm:py-24 bg-surface-secondary/35"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionTitle
            badge="Environnement Technique"
            title="Compétences & Outils"
            subtitle="Une présentation transparente et fidèle des technologies maîtrisées, en apprentissage ou utilisées avec assistance."
            className="mb-0"
          />

          <Link
            href="/competences"
            prefetch={true}
            className="inline-flex items-center gap-2 text-sm font-semibold text-electric hover:text-electric-hover group shrink-0"
          >
            <span>Consulter la page compétences</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Grille des langages, frameworks et bases de données */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-content-muted flex items-center gap-2">
            <Code2 className="w-4 h-4 text-electric" />
            <span>Technologies & Bases de données</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {techSkills.map((skill) => {
              const ratio = getLevelIndicatorRatio(skill.level);

              return (
                <div
                  key={skill.name}
                  className="skill-scrub-card p-5 rounded-2xl bg-surface-card border border-border-subtle hover:border-border-highlight transition-colors space-y-3 will-change-transform"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h4 className="font-bold text-content-primary text-base">
                        {skill.name}
                      </h4>
                      <span className="text-xs text-content-muted">
                        {skill.category}
                      </span>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold border ${getLevelBadgeClass(
                        skill.level
                      )}`}
                    >
                      {skill.level}
                    </span>
                  </div>

                  {/* Indicateur visuel qualitatif synchronisé au scroll */}
                  <div
                    className="h-1.5 w-full rounded-full bg-surface-tertiary overflow-hidden"
                    aria-hidden="true"
                  >
                    <div
                      data-ratio={ratio}
                      className="skill-bar-fill h-full w-full origin-left rounded-full bg-gradient-to-r from-electric to-electric-light will-change-transform"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Outils de développement */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-content-muted flex items-center gap-2">
            <Terminal className="w-4 h-4 text-electric" />
            <span>Outils de développement</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {toolSkills.map((tool) => (
              <div
                key={tool.name}
                className="skill-scrub-card p-4 rounded-xl bg-surface-card border border-border-subtle flex items-center justify-between gap-2 hover:border-border-highlight transition-colors will-change-transform"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-electric shrink-0" />
                  <span className="font-semibold text-sm text-content-primary">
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
    </section>
  );
}

"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { profileData } from "@/data/profile";
import { SectionTitle } from "@/components/SectionTitle";
import {
  ensureGsapRegistered,
  gsap,
  prefersReducedMotion,
} from "@/lib/gsap";

const STORY_STEPS = [
  {
    label: "Origines & Parcours",
    highlight: "Informatique et Développement d'Applications (IDA)",
    text: profileData.officialBioParagraphs[1],
  },
  {
    label: "Domaines de Prédilection",
    highlight: "e-commerce, gestion, automatisation et IA",
    text: profileData.officialBioParagraphs[2],
  },
  {
    label: "Projets Concrets",
    highlight: "transformer des idées en solutions concrètes",
    text: profileData.officialBioParagraphs[3],
  },
  {
    label: "Vision & Impact",
    highlight: "technologie, créativité et innovation",
    text: profileData.officialBioParagraphs[5],
  },
];

/**
 * Section À propos narrative synchronisée au Scroll Scrub.
 */
export function HomeAbout() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    ensureGsapRegistered();

    if (prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".about-story-list",
              start: "top 75%",
              end: "bottom 60%",
              scrub: 0.7,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>(".about-step").forEach((step) => {
        gsap.fromTo(
          step,
          { opacity: 0.2, y: 26 },
          {
            opacity: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: step,
              start: "top 88%",
              end: "top 55%",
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
      id="a-propos"
      className="py-16 sm:py-24 bg-surface-secondary/35"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <SectionTitle
            badge="À propos & Parcours"
            title="Une vision orientée impact"
            subtitle="Allier rigueur technique, créativité et compréhension du terrain pour bâtir des outils numériques durables."
            className="mb-0"
          />

          <Link
            href="/a-propos"
            prefetch={true}
            className="inline-flex items-center gap-2 text-sm font-semibold text-electric hover:text-electric-hover group shrink-0"
          >
            <span>Lire la présentation complète</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Fil narratif avec ligne de progression verticale synchronisée au scroll */}
        <div className="about-story-list relative pl-8 sm:pl-12 space-y-8">
          <div
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-0.5 bg-border-subtle rounded-full overflow-hidden"
            aria-hidden="true"
          >
            <div
              ref={progressLineRef}
              className="w-full h-full origin-top bg-gradient-to-b from-electric via-electric-light to-electric will-change-transform"
            />
          </div>

          {STORY_STEPS.map((item, idx) => (
            <article
              key={item.label}
              className="about-step relative p-6 sm:p-7 rounded-2xl bg-surface-card border border-border-subtle shadow-sm hover:border-border-highlight transition-colors will-change-transform"
            >
              <span
                className="absolute -left-[26px] sm:-left-[38px] top-7 w-4 h-4 rounded-full bg-surface-primary border-2 border-electric flex items-center justify-center"
                aria-hidden="true"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-electric" />
              </span>

              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-electric">
                  <Compass className="w-3.5 h-3.5" />
                  <span>0{idx + 1} · {item.label}</span>
                </span>
                <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-electric-soft text-content-accent border border-border-highlight">
                  {item.highlight}
                </span>
              </div>

              <p className="text-sm sm:text-base text-content-secondary leading-relaxed">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

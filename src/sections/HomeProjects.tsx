"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import { projectsData } from "@/data/projects";
import { SectionTitle } from "@/components/SectionTitle";
import {
  ensureGsapRegistered,
  gsap,
  prefersReducedMotion,
} from "@/lib/gsap";

/**
 * Section Projets cinématique :
 * - Desktop (>= 1024px) : galerie horizontale des 6 projets pilotée par le scroll vertical (Scroll Scrub).
 * - Mobile / Tablette (< 1024px) : défilement vertical naturel fluide.
 */
export function HomeProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    ensureGsapRegistered();

    if (prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop : défilement horizontal synchronisé au scroll vertical
      mm.add("(min-width: 1024px)", () => {
        const getScrollAmount = () =>
          Math.max(0, track.scrollWidth - window.innerWidth + 128);

        const tween = gsap.to(track, {
          x: () => -getScrollAmount(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${getScrollAmount()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        if (progressRef.current) {
          gsap.fromTo(
            progressRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: () => `+=${getScrollAmount()}`,
                scrub: 1,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        // Légère parallaxe interne sur les visuels pendant le mouvement horizontal
        gsap.utils.toArray<HTMLElement>(".project-cover-img").forEach((img) => {
          gsap.fromTo(
            img,
            { scale: 1.08 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: img,
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            }
          );
        });
      });

      // Mobile & Tablette : révélation verticale naturelle
      mm.add("(max-width: 1023px)", () => {
        gsap.utils.toArray<HTMLElement>(".project-cine-card").forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0.25, y: 20 },
            {
              opacity: 1,
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top 92%",
                end: "top 65%",
                scrub: 0.5,
              },
            }
          );
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="realisations"
      className="py-16 sm:py-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
          <SectionTitle
            badge="Portfolio & Réalisations"
            title="Projets & Solutions"
            subtitle="Six réalisations concrètes pour le commerce, l'éducation, la restauration, le transport et l'épargne collaborative."
            className="mb-0"
          />

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 shrink-0">
            <span className="hidden lg:inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-surface-card border border-border-subtle text-content-muted">
              Faites défiler pour parcourir (01 — 0{projectsData.length})
            </span>

            <Link
              href="/realisations"
              prefetch={true}
              className="inline-flex items-center gap-2 text-sm font-semibold text-electric hover:text-electric-hover group"
            >
              <span>Voir toutes les réalisations</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Barre de progression horizontale visible sur desktop */}
        <div
          className="hidden lg:block w-full h-1 bg-border-subtle rounded-full overflow-hidden mb-8"
          aria-hidden="true"
        >
          <div
            ref={progressRef}
            className="h-full w-full origin-left bg-gradient-to-r from-electric to-electric-light will-change-transform"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>

      {/* Piste horizontale sur desktop / grille verticale sur mobile */}
      <div className="max-w-7xl lg:max-w-none mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={trackRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:flex lg:flex-nowrap lg:gap-8 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-16 will-change-transform"
        >
          {projectsData.map((project, index) => {
            const isFinished = project.status === "Terminé";

            return (
              <article
                key={project.id}
                className="project-cine-card group flex flex-col lg:w-[400px] xl:w-[420px] shrink-0 rounded-2xl border border-border-subtle bg-surface-card overflow-hidden shadow-sm hover:border-electric/60 hover:shadow-glow transition-all duration-200"
              >
                {/* Visuel du projet au format 16:9 sans rognage */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-night border-b border-border-subtle">
                  <Image
                    src={project.coverImage}
                    alt={`Aperçu du projet ${project.title}`}
                    fill
                    className="project-cover-img object-cover object-center will-change-transform"
                    sizes="(max-width: 1023px) 100vw, 420px"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-night/80 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-night/90 text-white border border-border-highlight backdrop-blur-sm shadow-sm">
                      0{index + 1}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm shadow-sm ${
                        isFinished
                          ? "bg-night/85 text-emerald-400 border border-emerald-500/40"
                          : "bg-night/85 text-amber-400 border border-amber-500/40"
                      }`}
                    >
                      {isFinished ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <Clock className="w-3.5 h-3.5" />
                      )}
                      <span>{project.status}</span>
                    </span>
                  </div>
                </div>

                {/* Contenu de la carte */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-content-primary group-hover:text-electric transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-electric mt-1">
                    {project.tagline}
                  </p>
                  <p className="text-sm text-content-secondary mt-3 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>

                  <ul className="my-4 pt-4 border-t border-border-subtle space-y-1.5 text-xs text-content-secondary flex-1">
                    {project.features.slice(0, 3).map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-electric mt-1.5 shrink-0" />
                        <span className="line-clamp-1">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/realisations/${project.slug}`}
                    prefetch={true}
                    className="mt-2 inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl text-sm font-semibold bg-surface-tertiary hover:bg-electric text-content-primary hover:text-white transition-all duration-150 active:scale-[0.98] group/link"
                  >
                    <span>Consulter la fiche détaillée</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

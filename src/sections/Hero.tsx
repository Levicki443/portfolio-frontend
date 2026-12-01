"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, Sparkles, MapPin } from "lucide-react";
import { profileData } from "@/data/profile";
import { buildWhatsAppLink } from "@/lib/utils";
import {
  ensureGsapRegistered,
  gsap,
  prefersReducedMotion,
} from "@/lib/gsap";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const portraitFrameRef = useRef<HTMLDivElement>(null);
  const textColRef = useRef<HTMLDivElement>(null);

  const whatsappUrl = buildWhatsAppLink(
    profileData.contact.whatsappNumber,
    profileData.contact.whatsappDefaultMessage
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    ensureGsapRegistered();

    if (prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      // Apparition initiale sobre et rapide des éléments au-dessus de la ligne de flottaison
      gsap.from(".hero-stagger", {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from(portraitFrameRef.current, {
        clipPath: "inset(8% 8% 8% 8% round 1.5rem)",
        scale: 0.96,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        clearProps: "transform,clipPath,opacity",
      });

      const mm = gsap.matchMedia();

      // Desktop : parallaxe multicouche synchronisée au scroll (Scroll Scrub)
      mm.add("(min-width: 1024px)", () => {
        if (haloRef.current) {
          gsap.to(haloRef.current, {
            y: -90,
            scale: 1.18,
            opacity: 0.35,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          });
        }

        if (portraitWrapRef.current) {
          gsap.to(portraitWrapRef.current, {
            y: -36,
            scale: 1.04,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          });
        }

        if (textColRef.current) {
          gsap.to(textColRef.current, {
            y: -48,
            opacity: 0.35,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "25% top",
              end: "bottom top",
              scrub: 1,
            },
          });
        }
      });

      // Mobile & Tablette : parallaxe très légère pour préserver la fluidité
      mm.add("(max-width: 1023px)", () => {
        if (portraitWrapRef.current) {
          gsap.to(portraitWrapRef.current, {
            y: -14,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: 0.8,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden pt-8 pb-16 sm:pt-16 sm:pb-24"
    >
      {/* Halo lumineux d'ambiance en arrière-plan piloté au scroll */}
      <div
        ref={haloRef}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-electric/15 rounded-full blur-3xl pointer-events-none -z-10 will-change-transform"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Badge de disponibilité & Localisation */}
        <div className="hero-stagger flex justify-center lg:justify-start mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-surface-card border border-border-highlight text-content-secondary shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Disponible pour de nouveaux projets</span>
            <span className="text-border-strong">•</span>
            <span className="flex items-center gap-1 text-content-muted">
              <MapPin className="w-3 h-3 text-electric" />
              {profileData.location.display}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Portrait professionnel : order-1 sur mobile, order-2 sur desktop */}
          <div
            ref={portraitWrapRef}
            className="lg:col-span-5 flex justify-center order-1 lg:order-2 will-change-transform"
          >
            <div
              ref={portraitFrameRef}
              className="relative w-56 h-72 sm:w-72 sm:h-88 lg:w-80 lg:h-96 rounded-3xl p-2 bg-gradient-to-tr from-electric/45 via-border-subtle to-electric/20 shadow-glow hover:shadow-glow-lg transition-shadow duration-300"
            >
              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-border-highlight bg-night">
                <Image
                  src="/images/profile.jpg"
                  alt={`Photographie professionnelle de ${profileData.fullName}`}
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 224px, (max-width: 1024px) 288px, 320px"
                />
              </div>
            </div>
          </div>

          {/* Contenu textuel : order-2 sur mobile, order-1 sur desktop */}
          <div
            ref={textColRef}
            className="lg:col-span-7 space-y-6 text-center lg:text-left order-2 lg:order-1 will-change-transform"
          >
            <div className="hero-stagger space-y-3">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-content-primary leading-tight">
                Bonjour, je suis{" "}
                <span className="text-electric block sm:inline tracking-normal font-black">
                  OUATTARA&nbsp;ALI
                </span>
              </h1>
              <p className="text-base sm:text-xl font-medium text-content-secondary">
                {profileData.title}
              </p>
            </div>

            <div className="hero-stagger p-4 rounded-xl bg-surface-card border border-border-subtle shadow-sm max-w-xl mx-auto lg:mx-0">
              <p className="text-xs sm:text-base italic text-content-accent font-semibold flex items-center justify-center lg:justify-start gap-2">
                <Sparkles className="w-4 h-4 shrink-0 text-content-accent" />
                « {profileData.signature} »
              </p>
            </div>

            <p className="hero-stagger text-sm sm:text-lg text-content-secondary max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {profileData.shortBio}
            </p>

            <div className="hero-stagger pt-2 sm:pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                href="/realisations"
                prefetch={true}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold bg-electric hover:bg-electric-hover text-white shadow-glow hover:shadow-glow-lg transition-all duration-150 hover:scale-[1.02] active:scale-[0.97]"
              >
                <span>Découvrir mes projets</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold bg-surface-card border border-border-subtle hover:border-electric text-content-primary hover:text-electric transition-all duration-150 hover:scale-[1.02] active:scale-[0.97]"
              >
                <MessageCircle className="w-4 h-4 text-electric" />
                <span>Me contacter</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

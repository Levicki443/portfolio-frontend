"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { servicesData } from "@/data/services";
import { ServiceCard } from "@/components/ServiceCard";
import { SectionTitle } from "@/components/SectionTitle";
import {
  ensureGsapRegistered,
  gsap,
  prefersReducedMotion,
} from "@/lib/gsap";

export function HomeServices() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    ensureGsapRegistered();

    if (prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop : apparition progressive et léger décalage spatial en profondeur au scroll
      mm.add("(min-width: 1024px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".service-scrub-card");
        cards.forEach((card, index) => {
          const offsetDirection = index % 3 === 1 ? 36 : 22;

          gsap.fromTo(
            card,
            { opacity: 0.15, y: offsetDirection, scale: 0.97 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top 92%",
                end: "top 62%",
                scrub: 0.7,
              },
            }
          );
        });
      });

      // Mobile & Tablette : révélation verticale fluide et sobre
      mm.add("(max-width: 1023px)", () => {
        gsap.utils.toArray<HTMLElement>(".service-scrub-card").forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0.25, y: 18 },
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
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-16 sm:py-24 bg-surface-secondary/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <SectionTitle
            badge="Expertise & Solutions"
            title="Services proposés"
            subtitle="Six prestations techniques et digitales complètes, adaptées aux besoins réels des commerces, écoles et entrepreneurs."
            className="mb-0"
          />

          <Link
            href="/services"
            prefetch={true}
            className="inline-flex items-center gap-2 text-sm font-semibold text-electric hover:text-electric-hover group shrink-0"
          >
            <span>Voir le détail des {servicesData.length} services</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {servicesData.map((service) => (
            <div key={service.id} className="service-scrub-card will-change-transform flex">
              <ServiceCard service={service} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

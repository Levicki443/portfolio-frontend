"use client";

import React, { useEffect, useRef } from "react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * Barre de progression globale synchronisée au défilement de la page (Scroll Scrub).
 * Utilise exclusivement transform: scaleX pour une fluidité GPU à 60 ips.
 */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    ensureGsapRegistered();

    if (prefersReducedMotion()) {
      gsap.set(bar, { scaleX: 1, opacity: 0.4 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.25,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-transparent pointer-events-none"
      aria-hidden="true"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-electric via-electric-light to-electric shadow-glow will-change-transform"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}

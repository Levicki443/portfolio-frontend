"use client";

import React, { useEffect, useRef } from "react";
import {
  ensureGsapRegistered,
  gsap,
  prefersReducedMotion,
} from "@/lib/gsap";

/**
 * Séparateur horizontal animé au Scroll Scrub assurant une transition fluide entre sections.
 */
export function SectionSeparator() {
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const line = lineRef.current;
    if (!line) return;

    ensureGsapRegistered();

    if (prefersReducedMotion()) {
      gsap.set(line, { scaleX: 1, opacity: 0.45 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleX: 0.12, opacity: 0.2 },
        {
          scaleX: 1,
          opacity: 0.75,
          ease: "none",
          scrollTrigger: {
            trigger: line,
            start: "top 90%",
            end: "top 45%",
            scrub: 0.6,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-hidden="true">
      <div className="h-px w-full bg-border-subtle overflow-hidden">
        <div
          ref={lineRef}
          className="h-full w-full origin-center bg-gradient-to-r from-transparent via-electric to-transparent will-change-transform"
        />
      </div>
    </div>
  );
}

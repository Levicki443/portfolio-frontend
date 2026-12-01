"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let isRegistered = false;

/**
 * Enregistre ScrollTrigger une seule fois côté client.
 */
export function ensureGsapRegistered(): void {
  if (typeof window === "undefined" || isRegistered) {
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  isRegistered = true;
}

/**
 * Indique si l'utilisateur demande une réduction des animations (accessibilité).
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { gsap, ScrollTrigger };

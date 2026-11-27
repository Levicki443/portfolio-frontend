"use client";

import React from "react";
import { motion } from "framer-motion";

interface MotionRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  className?: string;
}

/**
 * Composant d'apparition progressive rapide et fluide au défilement.
 * Conforme au Cahier des charges (Section 11 : Animations légères et réactives).
 */
export function MotionReveal({
  children,
  delay = 0,
  duration = 0.26,
  direction = "up",
  className = "",
}: MotionRevealProps) {
  const getInitialPosition = () => {
    switch (direction) {
      case "up":
        return { opacity: 0, y: 12 };
      case "down":
        return { opacity: 0, y: -12 };
      case "left":
        return { opacity: 0, x: 12 };
      case "right":
        return { opacity: 0, x: -12 };
      case "none":
      default:
        return { opacity: 0 };
    }
  };

  return (
    <motion.div
      initial={getInitialPosition()}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

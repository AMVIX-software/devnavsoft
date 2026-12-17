"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

interface RevealAnimationProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Progressive-enhancement wrapper. Content remains visible at opacity 1 at all
 * times so navigation jumps, full-page captures, and reduced-motion preferences
 * never hide or delay access to content.
 */
export function RevealAnimation({
  children,
  className,
  delay = 0,
}: RevealAnimationProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.35,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

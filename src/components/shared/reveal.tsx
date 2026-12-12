"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

type RevealProps = Readonly<{
  children: ReactNode;
  className?: string;
  delay?: number;
}>;

/**
 * Content is rendered visible in the server output so a slow connection never
 * shows a blank page while the client bundle hydrates. The viewport reveal is
 * applied as a progressive enhancement once the component is interactive.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.62, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

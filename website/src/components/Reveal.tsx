"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Fades content in as it scrolls into view. MotionConfig (Providers.tsx) honours
 * prefers-reduced-motion, and a <noscript> rule in the layout keeps content
 * visible when JavaScript does not run. Use as="li" inside lists so the markup
 * stays a valid list.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li";
}) {
  const Component = as === "li" ? motion.li : motion.div;
  return (
    <Component
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}

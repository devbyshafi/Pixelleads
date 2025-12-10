"use client";

import { useScroll, useSpring, motion } from "framer-motion";

/**
 * Thin progress line at the very top of the viewport that reflects scroll depth.
 * Shared across all pages to give a subtle reading position indicator.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 right-0 top-0 z-[9999] h-[3px] origin-left bg-[color:var(--primary,#b7d1c7)]"
      style={{ scaleX }}
    />
  );
}

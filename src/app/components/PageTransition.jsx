"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";

export default function PageTransition({ children }) {
  const pathname = usePathname();
  const shouldReduce = useReducedMotion();

  // If user prefers reduced motion, render children without animation
  if (shouldReduce) return <div key={pathname}>{children}</div>;

  return (
    <AnimatePresence mode="wait">
      {/* Single keyed parent so AnimatePresence has only one child (avoids warning) */}
      <motion.div key={pathname} initial="enter" animate="enter" exit="exit">
        {/* subtle overlay to smooth perceived transition */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.06 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="fixed inset-0 z-40 pointer-events-none bg-black"
        />

        {/* Streamline Swipe: horizontal slide with momentum */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.34, ease: "circOut" }}
        >
          {children}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

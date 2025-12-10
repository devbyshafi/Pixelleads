"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./ThemeProvider";

/**
 * A soft night overlay that fades in when dark mode is active.
 * It adds a subtle vignette/atmosphere without blocking interactions.
 */
export default function NightShade() {
  const { theme, ready } = useTheme();
  const show = ready && theme === "dark";

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="night-shade"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.18 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="pointer-events-none fixed inset-0 z-[1] bg-black"
          style={{ mixBlendMode: "multiply" }}
          aria-hidden="true"
        />
      )}
    </AnimatePresence>
  );
}

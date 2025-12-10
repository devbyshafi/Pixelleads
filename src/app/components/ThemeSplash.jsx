"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "./ThemeProvider";

/**
 * Expanding color splash that originates near the logo and briefly tints the page
 * when theme changes. Purely visual; pointer events are left untouched.
 */
export default function ThemeSplash() {
  const { theme, ready } = useTheme();
  const [visibleTheme, setVisibleTheme] = useState(null);

  useEffect(() => {
    if (!ready) return;
    setVisibleTheme(theme);
  }, [theme, ready]);

  if (!ready) return null;

  const isDark = visibleTheme === "dark";
  const colors = isDark
    ? "radial-gradient(circle at 90px 56px, rgba(20,184,166,0.38), rgba(15,23,42,0.35), rgba(15,23,42,0))"
    : "radial-gradient(circle at 90px 56px, rgba(255,255,255,0.65), rgba(20,184,166,0.24), rgba(255,255,255,0))";

  return (
    <AnimatePresence mode="wait">
      {visibleTheme && (
        <motion.div
          key={visibleTheme}
          initial={{ clipPath: "circle(0% at 90px 56px)", opacity: 0.9 }}
          animate={{ clipPath: "circle(160% at 90px 56px)", opacity: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="pointer-events-none fixed inset-0 z-40"
          style={{ backgroundImage: colors, mixBlendMode: isDark ? "multiply" : "screen" }}
          aria-hidden="true"
        />
      )}
    </AnimatePresence>
  );
}

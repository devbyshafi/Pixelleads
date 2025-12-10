"use client";

import { AnimatePresence, motion } from "framer-motion";

export default function CircleThemeButton({
  isDark,
  onToggle,
  size = 36, // outer diameter in px
  border = 2, // border width in px
  ariaLabel = "Toggle theme",
  className = "",
}) {
  const teal = "#072F1F";
  const inner = size - border * 2; // content box

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={ariaLabel}
      onClick={onToggle}
      className={`relative inline-flex items-center justify-center rounded-full
                  transition-shadow focus:outline-none
                  hover:shadow-[0_0_0_6px_rgba(20,184,166,0.12)]
                  ${className}`}
      style={{
        width: size,
        height: size,
        boxSizing: "border-box",
        border: `${border}px solid ${teal}`,
        background: isDark ? "#0d1220" : "#ffffff",
      }}
    >
      {/* Subtle pulse on click */}
      <motion.span
        key={String(isDark)}
        className="absolute inset-0 rounded-full pointer-events-none"
        initial={{ scale: 0.9, opacity: 0.0 }}
        animate={{ scale: 1, opacity: 0.08 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        style={{ background: teal }}
      />

      {/* Icon container (square) */}
      <div className="relative" style={{ width: inner, height: inner }}>
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.div
              key="moon"
              initial={{ rotate: -90, scale: 0.6, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: 90, scale: 0.6, opacity: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 26 }}
              className="w-full h-full flex items-center justify-center"
            >
              <MoonIcon className="w-[60%] h-[60%] text-white/95" />
            </motion.div>
          ) : (
            <motion.div
              key="sun"
              initial={{ rotate: 90, scale: 0.6, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: -90, scale: 0.6, opacity: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 26 }}
              className="w-full h-full flex items-center justify-center"
            >
              <SunIcon className="w-[68%] h-[68%] text-yellow-500" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </button>
  );
}

/* clean, minimal icons */
function SunIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 2v2.5M12 19.5V22M4.22 4.22l1.77 1.77M18.01 18.01l1.77 1.77M2 12h2.5M19.5 12H22M4.22 19.78l1.77-1.77M18.01 5.99l1.77-1.77" />
    </svg>
  );
}

function MoonIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M21 12.5c0 4.694-3.806 8.5-8.5 8.5A8.5 8.5 0 0 1 7.2 4.51a.6.6 0 0 1 .87-.69 7.2 7.2 0 0 0 9.1 9.1.6.6 0 0 1 .69.88A8.44 8.44 0 0 1 21 12.5Z" />
    </svg>
  );
}

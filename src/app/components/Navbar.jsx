"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./ThemeProvider";
import CircleThemeButton from "./CircleThemeButton";

const LOGO_DESKTOP = 40; // px (e.g., 40 = 40x40)
const LOGO_MOBILE = 36; // px
const LOGO_LIGHT = "/assets/img/logo-pixelleads-transparent.png";
const LOGO_DARK = "/assets/img/logo-pixelleads-transparent-dark.png";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const logoSrc = isDark ? LOGO_DARK : LOGO_LIGHT;

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="sticky top-0 z-[200]"
      style={{ backgroundColor: "transparent" }}
    >
      {/* We use relative so we can absolutely place the desktop logo over the sidebar */}
      <div className="relative">
        {/* Desktop logo: sits directly over the sidebar, vertically centered */}
        <div className="hidden lg:flex absolute left-6 top-1/2 -translate-y-1/2">
          <Link
            href="/"
            className="flex items-center"
            aria-label="PixelLeads Home"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={logoSrc}
                initial={{ opacity: 0, scale: 0.9, y: -6, filter: "blur(4px)" }}
                animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.92, y: 6, filter: "blur(6px)" }}
                transition={{ type: "spring", stiffness: 200, damping: 22, mass: 0.8 }}
              >
                <Image
                  src={logoSrc}
                  alt="PixelLezads Logo"
                  width={200} 
                  height={42}
                  priority
                  draggable={false}
                  className="object-contain select-none max-w-[200px] h-auto"
                />
              </motion.div>
            </AnimatePresence>
          </Link>
        </div>

        {/* Main row: on mobile shows logo on the left; on desktop this row is shifted by the sidebar and aligned to content, with controls at right */}
        <div className="mx-auto max-w-8xl px-4 md:px-6 lg:ml-[240px] py-6 flex items-center justify-between">
          {/* Mobile/Tablet logo (hidden on lg+) */}
          <Link
            href="/"
            className="flex items-center lg:hidden"
            aria-label="PixelLeads Home"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={logoSrc}
                initial={{ opacity: 0, scale: 0.9, y: -4, filter: "blur(4px)" }}
                animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.92, y: 4, filter: "blur(6px)" }}
                transition={{ type: "spring", stiffness: 200, damping: 22, mass: 0.8 }}
              >
                <Image
                  src={logoSrc}
                  alt="PixelLeads Logo"
                  width={130} // base width for small screens
                  height={42}
                  priority
                  draggable={false}
                  className="object-contain select-none w-[130px] sm:w-[170px] md:w-[190px] h-auto"
                />
              </motion.div>
            </AnimatePresence>
          </Link>

          {/* Right controls */}
          <div className="ml-auto flex items-center gap-4">
            <CircleThemeButton
              isDark={isDark}
              onToggle={toggleTheme}
              size={36}
              border={2}
              ariaLabel={
                isDark ? "Switch to light mode" : "Switch to dark mode"
              }
            />

            <a
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-semibold
                         bg-[color:var(--brand-primary)] text-white
                         hover:bg-[color:var(--brand-primary-hover)] hover:shadow-[0_8px_30px_rgba(7,47,31,0.35)]
                         active:translate-y-[1px] transition"
            >
              <span>Contact</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="group-hover:translate-x-1 transition-transform"
              >
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </motion.header>
  );
}

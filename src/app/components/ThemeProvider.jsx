"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import { usePathname } from "next/navigation";
import { applyPageTheme } from "./pageTheme";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const pathname = usePathname();
  const [theme, setTheme] = useState(null);
  const sessionPreference = useRef(null);
  const ready = theme !== null;

  useEffect(() => {
    const resolved = applyPageTheme(pathname, sessionPreference.current);
    // Match the theme the document already applied before hydration.
    setTheme(resolved);
  }, [pathname]);

  function toggleTheme() {
    const next = document.documentElement.classList.contains("dark") ? "light" : "dark";
    try {
      window.localStorage.setItem("theme", next);
      sessionPreference.current = null;
    } catch {
      sessionPreference.current = next;
    }
    setTheme(applyPageTheme(pathname, next));
  }

  return (
    <ThemeContext.Provider value={{ theme: theme || "light", ready, toggleTheme }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);

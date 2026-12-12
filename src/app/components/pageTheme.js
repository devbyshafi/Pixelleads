// Keep this function self-contained so it can also run inline before hydration.
export function applyPageTheme(pathname, preference) {
  let saved = preference;
  if (!saved) {
    try {
      saved = window.localStorage.getItem("theme");
    } catch {
      // A blocked storage request still allows the system preference to work.
    }
  }

  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");
  const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
  const dark = isAdmin || saved === "dark" || (saved !== "light" && prefersDark);
  const root = document.documentElement;
  root.classList.toggle("dark", dark);
  root.classList.toggle("light", !dark);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#0b1511" : "#f7faf9");

  return dark ? "dark" : "light";
}

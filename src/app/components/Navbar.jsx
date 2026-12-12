"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { FiArrowRight } from "react-icons/fi";
import { useAuthSession } from "./AuthSessionProvider";
import { useTheme } from "./ThemeProvider";
import SignOutButton from "./SignOutButton";
import { CartLink } from "./CartControls";
import CircleThemeButton from "./CircleThemeButton";

const LOGO_LIGHT = "/assets/img/logo-pixelleads-transparent.png";
const LOGO_DARK = "/assets/img/logo-pixelleads-transparent-dark.png";
const COMPACT_NAV_LINKS = [
  { label: "Pricing", href: "/pricing" },
  { label: "Datasets", href: "/datasets" },
  { label: "Custom", href: "/custom-orders" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const { data: session } = useAuthSession();
  const [scrolled, setScrolled] = useState(false);
  const isDark = theme === "dark";
  const logoSrc = isDark ? LOGO_DARK : LOGO_LIGHT;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    // A direct link to featured datasets may scroll before hydration.
    const frame = requestAnimationFrame(handleScroll);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-[200] transition-colors duration-150 ${
        scrolled 
          ? "bg-[color:var(--card-bg)]/90 backdrop-blur-2xl border-b border-[color:var(--card-border)] shadow-sm" 
          : "bg-transparent"
      }`}
    >
      <div className="relative mx-auto flex h-20 w-full max-w-8xl items-center px-4 md:px-6 lg:px-8 xl:max-w-none">
        {/* Desktop Logo - Anchored over Sidebar */}
        <div className="hidden xl:flex absolute left-8 top-1/2 -translate-y-1/2">
          <Link
            href="/"
            className="flex items-center"
            aria-label="PixelLeads Home"
          >
            <Image
              src={logoSrc}
              alt="PixelLeads Logo"
              width={190}
              height={40}
              priority
              draggable={false}
              className="object-contain select-none w-[190px] h-auto"
            />
          </Link>
        </div>

        {/* Mobile/Tablet Logo & Controls */}
        <div className="flex xl:ml-[240px] items-center justify-between w-full">
          {/* Mobile Logo */}
          <Link
            href="/"
            className="flex items-center xl:hidden"
            aria-label="PixelLeads Home"
          >
            <Image
              src={logoSrc}
              alt="PixelLeads Logo"
              width={140}
              height={32}
              priority
              className="object-contain w-[110px] min-[375px]:w-[140px] sm:w-[140px] lg:w-[160px] h-auto"
            />
          </Link>

          <nav className="mx-2 hidden min-w-0 flex-1 items-center justify-center gap-1 md:flex xl:hidden" aria-label="Primary navigation">
            {[...COMPACT_NAV_LINKS, session?.user ? { label: "Account", href: "/account" } : { label: "Login", href: "/login" }].map((item) => {
              const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-2 py-2.5 text-[13px] font-bold transition lg:px-4 lg:text-sm ${
                    active
                      ? "bg-[color:var(--brand-primary)]/12 text-[color:var(--brand-primary)] shadow-[inset_0_0_0_1px_rgba(105,181,167,0.18)]"
                      : "text-[color:var(--muted)] hover:bg-[color:var(--panel)] hover:text-[color:var(--text)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Nav Actions */}
          <div className="ml-auto flex shrink-0 items-center gap-4">
            {session?.user ? (
              <div className="hidden xl:flex items-center gap-5 text-sm font-semibold">
                <Link href="/account" className="text-[color:var(--muted)] hover:text-[color:var(--text)] transition">
                  Account
                </Link>
                {(session.user.roles || []).some((role) =>
                  ["OWNER", "ADMIN", "OPS", "SALES", "FINANCE"].includes(role)
                ) ? (
                  <Link href="/admin" className="text-[color:var(--muted)] hover:text-[color:var(--text)] transition">
                    Admin
                  </Link>
                ) : null}
                <SignOutButton className="text-[color:var(--muted)] hover:text-[color:var(--text)] transition" />
              </div>
            ) : null}

            <div className="flex items-center gap-2.5 md:gap-3">
              <CartLink className="rounded-full hover:bg-[color:var(--pl-tint)]" />
              <CircleThemeButton
                isDark={isDark}
                onToggle={toggleTheme}
                size={36}
                border={2}
                ariaLabel={isDark ? "Light mode" : "Dark mode"}
              />

              <Link
                href="/contact"
                className="group hidden lg:inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 py-2 sm:px-4 text-[12px] font-black
                  bg-[color:var(--pl-button)] text-[color:var(--pl-button-text)] uppercase tracking-widest
                           hover:bg-[color:var(--brand-primary-hover)] hover:shadow-md
                           active:scale-95 transition-all shadow-sm"
              >
                <span>Contact</span>
                <FiArrowRight className="text-[13px] group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

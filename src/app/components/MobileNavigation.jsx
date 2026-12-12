"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { FiGlobe, FiHeart, FiCreditCard, FiDatabase, FiHome, FiInfo, FiLogIn, FiMail, FiMenu, FiShield, FiShoppingCart, FiUser, FiX } from "react-icons/fi";
import { useAuthSession } from "./AuthSessionProvider";
import styles from "./MobileNavigation.module.css";

const mainLinks = [
  { href: "/", label: "Home", icon: FiHome },
  { href: "/datasets", label: "Datasets", icon: FiDatabase },
  { href: "/pricing", label: "Pricing", icon: FiCreditCard },
];

const secondaryLinks = [
  { href:"/explore",label:"Explore datasets",icon:FiGlobe },
  { href:"/library",label:"Saved datasets",icon:FiHeart },
  { href: "/about", label: "About", icon: FiInfo },
  { href: "/custom-orders", label: "Custom request", icon: FiShoppingCart },
  { href: "/contact", label: "Contact", icon: FiMail },
];

const adminRoles = new Set(["OWNER", "ADMIN", "OPS", "SALES", "FINANCE"]);

function activePath(pathname, href) {
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

export default function MobileNavigation() {
  const pathname = usePathname();
  const { data: session } = useAuthSession();
  const navigation = useRef(null);
  const details = useRef(null);
  const summary = useRef(null);

  useEffect(() => {
    if (details.current) details.current.open = false;
  }, [pathname]);

  useEffect(() => {
    function handleOutside(event) {
      if (details.current?.open && !navigation.current?.contains(event.target)) {
        details.current.open = false;
      }
    }

    function handleEscape(event) {
      if (event.key !== "Escape" || !details.current?.open) return;
      event.preventDefault();
      details.current.open = false;
      summary.current?.focus();
    }

    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const moreLinks = [...secondaryLinks];
  if (session?.user) {
    moreLinks.push({ href: "/account", label: "Account", icon: FiUser });
    if (session.user.roles?.some((role) => adminRoles.has(role))) {
      moreLinks.push({ href: "/admin", label: "Admin", icon: FiShield });
    }
  } else {
    moreLinks.push({ href: "/login", label: "Login", icon: FiLogIn });
  }

  return (
    <nav ref={navigation} className={styles.dock} aria-label="Mobile navigation">
      {mainLinks.map(({ href, label, icon: Icon }) => (
        <Link key={href} href={href} className={styles.tab} data-active={activePath(pathname, href)} aria-current={pathname === href ? "page" : undefined}>
          <Icon aria-hidden="true" />
          {label}
        </Link>
      ))}
      <details ref={details} className={styles.more}>
        <summary ref={summary} className={styles.tab} data-active={moreLinks.some(({ href }) => activePath(pathname, href))}>
          <FiMenu className={styles.openIcon} aria-hidden="true" />
          <FiX className={styles.closeIcon} aria-hidden="true" />
          Menu
        </summary>
        <ul className={styles.panel}>
          {moreLinks.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <Link href={href} className={styles.panelLink} aria-current={pathname === href ? "page" : undefined}>
                <Icon aria-hidden="true" />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </details>
    </nav>
  );
}

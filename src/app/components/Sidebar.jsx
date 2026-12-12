"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useAuthSession } from "./AuthSessionProvider";
import {
  FiInfo, FiGlobe, FiHeart, 
  FiCreditCard, 
  FiDatabase, 
  FiShoppingCart, 
  FiMail, 
  FiUser, 
  FiShield, 
  FiLogIn,
  FiHome
} from "react-icons/fi";
import { FaTelegramPlane, FaWhatsapp } from "react-icons/fa";

const MAIN_LINKS = [
  { label: "Home", href: "/", icon: FiHome },
  { label: "About", href: "/about", icon: FiInfo },
  { label: "Pricing", href: "/pricing", icon: FiCreditCard },
  { label: "Datasets", href: "/datasets", icon: FiDatabase },
  { label:"Explore",href:"/explore",icon:FiGlobe },
  { label:"Saved datasets",href:"/library",icon:FiHeart },
  { label: "Custom request", href: "/custom-orders", icon: FiShoppingCart },
  { label: "Contact", href: "/contact", icon: FiMail },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useAuthSession();

  const accountLinks = [];
  if (session?.user) {
    accountLinks.push({ label: "Account", href: "/account", icon: FiUser });
    if ((session.user.roles || []).some((role) => ["OWNER", "ADMIN", "OPS", "SALES", "FINANCE"].includes(role))) {
      accountLinks.push({ label: "Admin", href: "/admin", icon: FiShield });
    }
  } else {
    accountLinks.push({ label: "Login", href: "/login", icon: FiLogIn });
  }

  const NavLink = ({ item }) => {
    const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href + "/"));
    const Icon = item.icon;

    return (
      <Link
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={`group flex items-center gap-3 rounded-xl px-4 py-2.5 text-[14px] font-semibold transition-all duration-200
          ${
            active
              ? "bg-[color:var(--brand-primary)]/10 text-[color:var(--brand-primary)] shadow-[inset_0_0_0_1px_rgba(105,181,167,0.2)]"
              : "text-[color:var(--muted)] hover:bg-[color:var(--panel)] hover:text-[color:var(--text)]"
          }`}
      >
        <Icon className={`text-lg transition-transform duration-200 group-hover:scale-110 ${active ? "text-[color:var(--brand-primary)]" : "text-[color:var(--muted)] group-hover:text-[color:var(--brand-primary)]"}`} />
        {item.label}
      </Link>
    );
  };

  return (
    <div className="hidden xl:block">
      <aside className="fixed left-0 top-20 z-40 h-[calc(100vh-80px)] w-[240px] border-r border-[color:var(--card-border)]/25 bg-[color:var(--bg)]/55 backdrop-blur-xl dark:bg-[#06110d]/72">
        <motion.nav
          initial={false}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex h-full w-full flex-col overflow-y-auto overflow-x-hidden px-4 py-8 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="space-y-8">
            {/* Main Group */}
            <div>
              <h3 className="px-4 text-[10px] font-black uppercase tracking-[0.15em] text-[color:var(--muted)] mb-4">
                Main Menu
              </h3>
              <ul className="space-y-1">
                {MAIN_LINKS.map((item) => (
                  <li key={item.href}>
                    <NavLink item={item} />
                  </li>
                ))}
              </ul>
            </div>

            {/* Account Group */}
            <div>
              <h3 className="px-4 text-[10px] font-black uppercase tracking-[0.15em] text-[color:var(--muted)] mb-4">
                Account
              </h3>
              <ul className="space-y-1">
                {accountLinks.map((item) => (
                  <li key={item.href}>
                    <NavLink item={item} />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-auto flex items-center gap-3 pt-8">
            <a
              href="https://t.me/pixelleadsusa"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message PixelleadsUSA on Telegram"
              title="Telegram USA - fastest response"
              className="group relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-sky-500 text-white shadow-lg shadow-sky-500/20 transition-all hover:-translate-y-0.5 hover:bg-sky-600 hover:shadow-sky-500/30"
            >
              <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-[color:var(--bg)] bg-emerald-400" />
              <FaTelegramPlane size={22} className="transition-transform group-hover:scale-110" />
            </a>
            <a
              href="https://wa.me/17794296171?text=Hi%20Pixelleads%2C%20I%27m%20interested%20in%20lead%20data%20and%20custom%20dataset%20support.%20Can%20you%20help%20me%3F"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message Pixelleads on WhatsApp"
              className="group relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 transition-all hover:-translate-y-0.5 hover:bg-emerald-600 hover:shadow-emerald-500/30"
            >
              <FaWhatsapp size={22} className="transition-transform group-hover:scale-110" />
            </a>
          </div>
        </motion.nav>
      </aside>
    </div>
  );
}

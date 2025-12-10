"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const LINKS = [
  ["About", "/about"],
  ["Pricing", "/pricing"],
  ["Datasets", "/datasets"],
  ["Order", "/order"],
  ["Contact", "/contact"],
  ["Login", "/login"],
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    // Sticky under the navbar (navbar ~80px high => top-20), full height, no border line
    <aside className="hidden lg:block sticky top-20 h-[calc(100vh-80px)] bg-[color:var(--nav-bg)]">
      <motion.nav
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-[240px] px-5 py-6 overflow-auto bg-[color:var(--nav-bg)]"
      >
        <div className="text-sm font-semibold px-10 text-[color:var(--muted)] mb-3">
          Navigation
        </div>

        <ul className="space-y-1">
          {LINKS.map(([label, href]) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`block rounded-lg px-10 py-2 text-[18px] transition
                    ${
                      active
                        ? "bg-teal-600/15 text-teal-400"
                        : "text-[color:var(--text)]/85 hover:bg-[color:var(--chip-bg)] hover:text-[color:var(--text)]"
                    }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </motion.nav>
    </aside>
  );
}

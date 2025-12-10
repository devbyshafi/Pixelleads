"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    // Set initial time
    const updateTime = () => {
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };

    updateTime();

    // Update time every second
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const year = new Date().getFullYear();
  const month = new Date().toLocaleDateString("en-US", { month: "long" });
  const date = new Date().getDate();

  return (
    <>
      {/* main footer */}
      <motion.footer
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full mt-24 pb-8"
      >
        <div className="max-w-8xl mx-auto px-6 md:px-10 lg:grid lg:grid-cols-[240px_1fr] gap-0">
          {/* spacer to match sidebar on desktop */}
          <div className="hidden lg:block" />

          <div
            className="bg-gradient-to-br from-[color:var(--brand-primary)] to-[#0b1511]
                       text-[#eafbee]
                       shadow-[0_-6px_44px_0_rgba(46,204,113,0.13)]
                       border-t border-teal-100/10
                       rounded-3xl"
          >
            <div className="rounded-3xl overflow-hidden">
              {/* constrained content box (matches page content width) */}
              <div className="max-w-8xl mx-auto px-6 md:px-10 py-9 w-full">
                {/* layout: more space on the left, middle for links, right auto */}
                <div className="grid gap-6 items-start md:grid-cols-[minmax(260px,1.2fr)_minmax(320px,1.6fr)_auto]">
                  {/* brand */}
                  <div className="flex items-center gap-4 min-w-[260px]">
                  <div className="w-16 h-16 rounded-lg overflow-hidden">
                    <Image
                      src="/favicon.ico"
                      alt="Pixelleads favicon"
                      width={64}
                      height={64}
                      className="object-contain"
                      priority
                    />
                  </div>
                    <div>
                      <div className="text-white font-extrabold text-[1.36rem] mb-[2px] tracking-wide">
                        Pixelleads
                      </div>
                      <div className="text-[#b7ffe1] font-semibold tracking-wider text-[0.97rem] opacity-90">
                        Malaysia’s Fastest Dataset Delivery Platform
                      </div>
                    </div>
                  </div>

                  {/* links */}
                  <nav className="flex flex-wrap justify-center md:justify-center gap-4 md:gap-5 text-[1.04rem] font-semibold">
                    {[
                      ["About", "/about"],
                      ["Pricing", "/pricing"],
                      ["Datasets", "/datasets"],
                      ["Custom Order", "/order"],
                      ["FAQ", "/faq"],
                      ["Privacy", "/privacy"],
                      ["Terms", "/terms"],
                      ["Refund", "/refund"],
                      ["Contact", "/contact"],
                    ].map(([label, href]) => (
                      <Link
                        key={label}
                        href={href}
                        className="px-2 py-1 rounded-lg text-[#eafbee] hover:bg-[#23d68c33] hover:text-[color:var(--brand-primary)] transition"
                      >
                        {label}
                      </Link>
                    ))}
                  </nav>

                  {/* social (INLINE SVGs — no external requests) */}
                  <div className="flex items-center justify-end gap-3 min-w-[140px]">
                    <a
                      href="https://linkedin.com/company/pixelleads"
                      title="LinkedIn"
                      target="_blank"
                      className="bg-white rounded-full p-2.5 border-2 border-[#eafbee] hover:bg-[#b7ffe1] text-[color:var(--brand-primary)] transition-transform hover:-rotate-6 hover:scale-110"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5.001 2.5 2.5 0 0 0 0-5ZM3 9h4v12H3zM14.5 9c-2.042 0-3.5 1.29-3.5 3.68V21h4v-6.46c0-1.16.56-2.34 1.88-2.34 1.28 0 1.62 1 1.62 2.44V21h4v-6.9C22.5 10.86 20.7 9 18.2 9c-1.48 0-2.5.64-3.1 1.47V9h-0.6Z" />
                      </svg>
                    </a>
                    <a
                      href="https://wa.me/+601112907182?text=Hi, I'm looking for leads. Are you available?"
                      title="WhatsApp"
                      target="_blank"
                      className="bg-white rounded-full p-2.5 border-2 border-[#eafbee] hover:bg-[#b7ffe1] text-[color:var(--brand-primary)] transition-transform hover:-rotate-6 hover:scale-110"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M.057 24l1.687-6.163A11.867 11.867 0 0 1 0 11.944C0 5.355 5.373 0 12 0s12 5.355 12 11.944C24 18.533 18.627 24 12 24c-2.054 0-3.977-.508-5.663-1.402L.057 24zM6.6 20.013c1.6.95 3.3 1.437 5.4 1.437 5.6 0 10.2-4.46 10.2-9.93 0-5.47-4.6-9.93-10.2-9.93-5.6 0-10.2 4.46-10.2 9.93 0 2.03.63 3.92 1.8 5.5l-.9 3.28 3.9-.29z" />
                        <path
                          d="M17.5 14.1c-.2-.1-1.2-.6-1.4-.7-.2-.1-.4-.1-.6.1-.2.2-.7.8-.8.9-.1.1-.3.1-.5 0-1-.5-1.8-1.1-2.5-2-.2-.3-.3-.4-.1-.6.1-.1.2-.3.3-.4.1-.1.1-.2.2-.3.1-.1.1-.2 0-.3l-.7-1.7c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.3 0-.5.2-.2.2-.7.7-.7 1.7 0 1 .7 2 1 2.4.2.3 1.4 2.2 3.4 3 .5.2.9.3 1.2.4.5.1 1 .1 1.3.1.4 0 1.2-.5 1.3-1 .2-.5.2-1 .2-1.1 0-.1-.1-.2-.3-.3z"
                          fill="currentColor"
                        />
                      </svg>
                    </a>
                    <a
                      href="mailto:support@pixelleads.store"
                      title="Email"
                      className="bg-white rounded-full p-2.5 border-2 border-[#eafbee] hover:bg-[#b7ffe1] text-[color:var(--brand-primary)] transition-transform hover:-rotate-6 hover:scale-110"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          d="M2 6h20v12H2z"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                        <path
                          d="M2 6l10 7L22 6"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                      </svg>
                    </a>
                  </div>
                </div>

                <div className="text-center text-[#b1d9c3] tracking-wide mt-8 text-sm">
                  &copy; {month} {date}, {year} • {time}{" "}
                  <span className="font-bold text-[#eafbee]">
                    Pixelleads.store
                  </span>{" "}
                  — Malaysia | All rights reserved.
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.footer>

      {/* floating bottom navbar — MOBILE ONLY */}
      <motion.nav
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed md:hidden bottom-[calc(env(safe-area-inset-bottom)+16px)] z-[9999] inset-x-0 px-2"
      >
        <div className="mx-auto w-full max-w-[560px]">
          <div
            className="box-border w-full max-w-[calc(100vw-16px)]
                 bg-white text-black rounded-full
                 shadow-[0_6px_32px_rgba(46,204,113,0.10),0_1.5px_4px_rgba(0,0,0,0.13)]
                 px-3 py-2.5"
          >
            <div
              className="flex items-center justify-center gap-2 sm:gap-3
                   overflow-x-auto whitespace-nowrap scroll-smooth
                   [-ms-overflow-style:none] [scrollbar-width:none]
                   [&::-webkit-scrollbar]:hidden"
            >
              {[
                ["About", "/about"],
                ["Pricing", "/pricing"],
                ["Datasets", "/datasets"],
                ["Order", "/order"],
                ["Contact", "/contact"],
                ["Login", "/login"],
              ].map(([label, href]) => (
                <Link
                  key={label}
                  href={href}
                  className="text-[13px] sm:text-[15px] font-semibold
                       px-2 py-1.5 rounded-md
                       hover:bg-[#b7ffe1] hover:shadow-[0_6px_30px_#1de9b699] transition"
                  aria-label={label}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </motion.nav>
    </>
  );
}

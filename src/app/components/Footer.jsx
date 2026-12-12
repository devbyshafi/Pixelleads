"use client";

import Link from "next/link";
import Image from "next/image";
import { FaTelegramPlane } from "react-icons/fa";

export default function Footer({ compact = false, onPreferences }) {
  return (
    <>
      {/* main footer */}
      <footer className={`w-full ${compact ? "mt-8 pb-6" : "mt-5 md:mt-9 pb-24 md:pb-7"}`}
      >
        <div className="max-w-[91rem] mx-auto px-[clamp(1.25rem,4vw,4.75rem)]">
          <div
            className="bg-[color:var(--card-bg)]/60 backdrop-blur-xl
                       text-[color:var(--text)]
                       shadow-[0_6px_24px_rgba(10,44,32,0.04)]
                       border border-[color:var(--card-border)]
                       rounded-3xl"
          >
            <div className="rounded-3xl overflow-hidden">
              {/* constrained content box (matches page content width) */}
              <div className={`max-w-8xl mx-auto px-5 md:px-10 w-full ${compact ? "py-6" : "py-9"}`}>
                {/* layout: more space on the left, middle for links, right auto */}
                <div
                  className={`grid items-start justify-items-center md:justify-items-stretch lg:grid-cols-[minmax(240px,1.2fr)_minmax(270px,1.6fr)_auto] ${
                    compact ? "gap-5 md:gap-4" : "gap-8 md:gap-6"
                  }`}
                >
                  {/* brand */}
                  <div className="flex flex-col items-center text-center gap-3 min-w-0 md:min-w-[260px] md:flex-row md:text-left md:gap-4">
                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-lg overflow-hidden">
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
                      <div className="text-[color:var(--text)] font-extrabold text-[1.35rem] md:text-[1.36rem] mb-[2px] tracking-wide">
                        Pixelleads
                      </div>
                      <div className="mx-auto max-w-[260px] md:mx-0 md:max-w-none text-[color:var(--muted)] font-semibold tracking-wider text-[0.86rem] md:text-[0.87rem] leading-relaxed">
                        Business and consumer datasets
                      </div>
                    </div>
                  </div>

                  {/* links */}
                  <nav className="grid w-full max-w-[320px] grid-cols-3 justify-items-center gap-x-3 gap-y-6 text-center text-[0.98rem] font-semibold md:flex md:max-w-none md:flex-wrap md:justify-center md:gap-5 md:text-[1.04rem]">
                    {[
                      ["About", "/about"],
                      ["Pricing", "/pricing"],
                      ["Datasets", "/datasets"],
                      ["Custom Request", "/custom-orders"],
                      ["FAQ", "/faq"],
                      ["Privacy", "/privacy"],
                      ["Terms", "/terms"],
                      ["Refund", "/refund"],
                      ["Contact", "/contact"],
                    ].map(([label, href]) => (
                      <Link
                        key={label}
                        href={href}
                        className="px-1.5 py-1 rounded-lg text-[color:var(--muted)] hover:bg-[color:var(--brand-primary)]/10 hover:text-[color:var(--brand-primary)] transition"
                      >
                        {label}
                      </Link>
                    ))}
                  </nav>

                  {/* social (INLINE SVGs — no external requests) */}
                  <div className="flex items-center justify-center md:justify-end gap-3 min-w-0 md:min-w-[140px]">
	                    <a
	                      href="https://t.me/pixelleadsusa"
	                      title="Telegram USA"
	                      target="_blank"
	                      rel="noopener noreferrer"
	                      className="bg-sky-500/10 rounded-full p-2.5 border border-sky-300/25 text-sky-300 hover:bg-sky-500/20 hover:text-sky-200 transition-all hover:-rotate-6 hover:scale-110"
	                    >
	                      <FaTelegramPlane size={20} aria-hidden="true" />
	                    </a>
	                    <a
	                      href="https://linkedin.com/company/pixelleads"
	                      title="LinkedIn"
	                      target="_blank"
	                      rel="noopener noreferrer"
	                      className="bg-[color:var(--card-bg)]/80 rounded-full p-2.5 border border-[color:var(--card-border)] hover:bg-[color:var(--brand-primary)]/10 hover:text-[color:var(--brand-primary)] transition-all hover:-rotate-6 hover:scale-110"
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
	                      href="https://wa.me/17794296171?text=Hi%20Pixelleads%2C%20I%27m%20interested%20in%20lead%20data%20and%20custom%20dataset%20support.%20Can%20you%20help%20me%3F"
	                      title="WhatsApp"
	                      target="_blank"
	                      rel="noopener noreferrer"
	                      className="bg-[color:var(--card-bg)]/80 rounded-full p-2.5 border border-[color:var(--card-border)] hover:bg-[color:var(--brand-primary)]/10 hover:text-[color:var(--brand-primary)] transition-all hover:-rotate-6 hover:scale-110"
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
                      className="bg-[color:var(--card-bg)]/80 rounded-full p-2.5 border border-[color:var(--card-border)] hover:bg-[color:var(--brand-primary)]/10 hover:text-[color:var(--brand-primary)] transition-all hover:-rotate-6 hover:scale-110"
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

                <div className={`text-center text-[color:var(--muted)] tracking-wide text-sm ${compact ? "mt-5" : "mt-8"}`}>
                  &copy; {new Date().getUTCFullYear()}{" "}
                  <span className="font-bold text-[color:var(--text)]">
                    Pixelleads.store
                  </span>{" "}
                  — Malaysia | All rights reserved.
                  {onPreferences && (
                    <button id="analytics-preferences" type="button" onClick={onPreferences}
                      className="mx-auto mt-1 block min-h-11 text-sm font-semibold text-[color:var(--pl-accent)] underline underline-offset-4">
                      Analytics preferences
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

    </>
  );
}

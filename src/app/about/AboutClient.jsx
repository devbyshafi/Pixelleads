"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

/* ---------- tiny animation helpers ---------- */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay },
  viewport: { once: true, amount: 0.2 },
});

const scaleIn = (delay = 0) => ({
  initial: { opacity: 0, scale: 0.96 },
  whileInView: { opacity: 1, scale: 1 },
  transition: { duration: 0.6, delay },
  viewport: { once: true, amount: 0.2 },
});

/* ---------- minimal inline icons for pipeline cards ---------- */
const Icon = {
  ingest: (props) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M12 3v10m0 0l3-3m-3 3l-3-3M6 14v4a3 3 0 003 3h6a3 3 0 003-3v-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  normalize: (props) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M4 7h16M4 12h10M4 17h7" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  validate: (props) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M9 12l2 2 4-5M12 3l7 4v6a7 7 0 11-14 0V7l7-4z" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  enrich: (props) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M11 9l2 2m-6 6l2-2" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  package: (props) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M3 7l9-4 9 4-9 4-9-4zm0 4l9 4 9-4m-9 4v8" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  deliver: (props) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M3 7h13l5 6v7h-6M3 7v13h10V7M7 20a2 2 0 11-.001-4.001A2 2 0 017 20zm10 0a2 2 0 11-.001-4.001A2 2 0 0117 20z" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
};

export default function AboutClient() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const stats = [
    ["4B+", "Reachable Records"],
    ["190+", "Countries Covered"],
    ["93%+", "Avg. Email Validity"],
    ["< 3 min", "Avg. Download Time"],
  ];

  const values = [
    [
      "Privacy-First",
      "We honor regional laws and opt-out signals. Datasets are structured for compliant outreach from day one.",
    ],
    [
      "Accuracy by Design",
      "Multi-layer checks (SMTP/MX, role heuristics, disposables, bounce diffing) keep noise low and delivery high.",
    ],
    [
      "Transparent Pricing",
      "Clear, fair pricing. No surprise penalties. Custom briefs receive fixed quotes up front.",
    ],
    [
      "Human Support",
      "Real operators who help with targeting, segmentation, CRM imports, and fast corrections.",
    ],
  ];

  const pipeline = [
    {
      title: "Ingestion",
      desc:
        "Partner feeds, purchase orders, and regulated crawlers stream into typed lakes with schema contracts.",
      icon: Icon.ingest,
    },
    {
      title: "Normalization",
      desc:
        "Entity resolution, dedupe, phone/email canonicalization, locale formatting, and cross-source IDs.",
      icon: Icon.normalize,
    },
    {
      title: "Validation",
      desc:
        "MX/SMTP pings, role/disposable filters, suppression lists, and rolling bounce-history diffs.",
      icon: Icon.validate,
    },
    {
      title: "Enrichment",
      desc:
        "Firmographics, tech tags, seniority, geo, revenue bands, and compliant intent proxies.",
      icon: Icon.enrich,
    },
    {
      title: "Packaging",
      desc:
        "CSV/Parquet with CRM-ready field maps (Salesforce, HubSpot, custom) and per-buyer watermarking.",
      icon: Icon.package,
    },
    {
      title: "Delivery",
      desc:
        "Edge CDN signed URLs with checksums for instant downloads; API hooks for larger briefs.",
      icon: Icon.deliver,
    },
  ];

  const team = [
    {
      name: "Aisha Karim",
      role: "Data Operations",
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1000&q=80",
    },
    {
      name: "Jon Reyes",
      role: "Platform Engineering",
      img: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?auto=format&fit=crop&w=1000&q=80",
    },
    {
      name: "Meera Shah",
      role: "Customer Success",
      img: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1000&q=80",
    },
  ];

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors">
      {/* progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 h-[3px] origin-left bg-teal-400/80 z-[200]"
      />

      <Navbar />

      <div className="lg:grid lg:grid-cols-[240px_1fr]">
        <Sidebar />

        {/* CONTENT */}
        <div className="w-full">
          {/* HERO */}
          <section className="max-w-8xl mx-auto px-6 md:px-10 pt-6 md:pt-8 pb-10">
            <div className="relative overflow-hidden rounded-3xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-12">
              <div className="absolute -left-10 -top-10 w-80 h-80 rounded-full blur-3xl bg-teal-400/10" />
              <div className="absolute -right-12 -bottom-12 w-96 h-96 rounded-full blur-3xl bg-cyan-400/10" />
              <motion.div
                {...fadeUp(0.02)}
                className="grid lg:grid-cols-[1.1fr_.9fr] gap-10 items-center"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {["Privacy-First", "Verified Records", "Instant Access"].map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[color:var(--chip-border)] bg-[color:var(--chip-bg)] px-3 py-1 text-xs text-[color:var(--muted)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
                    Data that powers{" "}
                    <span className="text-[color:var(--primary,#7c8d84)]">
                      real outcomes.
                    </span>
                  </h1>
                  <p className="text-[color:var(--muted)] max-w-2xl">
                    PixelLeads is a privacy-first data studio. We source, validate, and ship
                    campaign-ready B2B &amp; B2C datasets so your team can focus on messaging—not
                    spreadsheet cleanup. Clear pricing, instant access, human support.
                  </p>
                  <div className="flex gap-3">
                    <Link
                      prefetch
                      href="/#catalog"
                      className="inline-flex items-center justify-center rounded-xl px-5 py-3 font-semibold bg-[color:var(--brand-primary)] text-white hover:bg-[color:var(--brand-primary-hover)] transition"
                    >
                      Browse datasets
                    </Link>
                    <Link
                      prefetch
                      href="/contact"
                      className="inline-flex items-center justify-center rounded-xl px-5 py-3 font-semibold border border-[color:var(--divider)] hover:bg-[color:var(--panel)] transition"
                    >
                      Talk to us
                    </Link>
                  </div>
                </div>

                <motion.div {...scaleIn(0.05)} className="relative">
                  <div className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-3">
                    <div className="rounded-xl overflow-hidden border border-[color:var(--card-border)]">
                      <div className="relative aspect-[16/10]">
                        <Image
                          src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80"
                          alt="Data tooling preview"
                          fill
                          sizes="(min-width:1024px) 45vw, 100vw"
                          className="object-cover"
                          priority
                        />
                      </div>
                    </div>
                    <span className="block text-xs text-[color:var(--muted)] mt-3">
                      Internal curation &amp; validation tools.
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </section>

          {/* TRUST / STATS */}
          <section className="max-w-8xl mx-auto px-6 md:px-10 pb-14">
            <motion.div {...fadeUp(0.04)} className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map(([num, label]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-5 text-center"
                >
                  <div className="text-2xl md:text-3xl font-extrabold">{num}</div>
                  <div className="text-xs text-[color:var(--muted)] mt-1">{label}</div>
                </div>
              ))}
            </motion.div>
          </section>

          {/* STORY */}
          <section className="max-w-8xl mx-auto px-6 md:px-10 pb-14">
            <motion.h2 {...fadeUp()} className="text-2xl md:text-3xl font-bold mb-6">
              Our story
            </motion.h2>
            <div className="grid lg:grid-cols-3 gap-6">
              <motion.div
                {...fadeUp(0.05)}
                className="lg:col-span-1 rounded-2xl overflow-hidden border border-[color:var(--card-border)]"
              >
                <div className="relative aspect-[4/5]">
                  <Image
                    src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1400&q=80"
                    alt="Team work session"
                    fill
                    sizes="(min-width:1024px) 30vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </motion.div>

              <motion.div {...fadeUp(0.05)} className="lg:col-span-2 space-y-5">
                <div className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-5">
                  <p className="text-[color:var(--muted)] leading-relaxed">
                    We started in 2022 as a small internal tool to fix list quality for a handful of
                    agencies. That tool grew into a full pipeline: compliant sourcing, enrichment,
                    and real-time verification at scale. By 2024 we launched a self-serve catalog for
                    instant downloads. Today, with 4B+ records spanning 190+ countries, PixelLeads
                    delivers campaign-ready audiences and custom briefs in days—not weeks—while
                    keeping privacy and deliverability at the core of every dataset.
                  </p>
                </div>

                <ol className="grid sm:grid-cols-2 gap-4">
                  {[
                    ["2022", "Built the first ingestion and QC stack for in-house campaigns."],
                    ["2023", "Scaled verification and enrichment; opened to beta users."],
                    ["2024", "Launched self-serve catalog with CRM-ready field maps."],
                    ["2025", "Expanded to 4B+ records across 190+ countries; custom briefs at speed."],
                  ].map(([year, text]) => (
                    <li
                      key={year}
                      className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-5"
                    >
                      <div className="text-teal-300/90 text-sm font-semibold">{year}</div>
                      <div className="font-medium mt-1">{text}</div>
                    </li>
                  ))}
                </ol>
              </motion.div>
            </div>
          </section>

          {/* VALUES GRID */}
          <section className="max-w-8xl mx-auto px-6 md:px-10 pb-14">
            <motion.h2 {...fadeUp()} className="text-2xl md:text-3xl font-bold mb-6">
              What we stand for
            </motion.h2>
            <div className="grid md:grid-cols-2 gap-6">
              {values.map(([title, desc], i) => (
                <motion.div
                  key={title}
                  {...fadeUp(i * 0.05)}
                  className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6"
                >
                  <h3 className="font-semibold">{title}</h3>
                  <p className="text-sm text-[color:var(--muted)] mt-2">{desc}</p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* PIPELINE — typical card style */}
          <section className="max-w-8xl mx-auto px-6 md:px-10 pb-14">
            <motion.h2 {...fadeUp()} className="text-2xl md:text-3xl font-bold mb-6">
              Our data pipeline
            </motion.h2>

            <motion.div {...fadeUp(0.04)} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {pipeline.map(({ title, desc, icon: I }) => (
                <div
                  key={title}
                  className="group rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-5 hover:border-teal-500/50 transition"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--panel)] border border-[color:var(--divider)]">
                      <I className="h-5 w-5" />
                    </span>
                    <div className="font-semibold">{title}</div>
                  </div>
                  <p className="text-sm text-[color:var(--muted)] mt-3">{desc}</p>
                </div>
              ))}
            </motion.div>
          </section>

          {/* CTA */}
          <section className="max-w-8xl mx-auto px-6 md:px-10 pb-24">
            <motion.div
              {...fadeUp(0.06)}
              className="relative overflow-hidden rounded-3xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-8 md:p-12 text-center"
            >
              <div className="absolute -inset-8 -z-10 blur-3xl bg-teal-400/10 rounded-[40px]" />
              <h3 className="text-2xl md:text-3xl font-bold">
                Need a <span className="text-teal-400">custom audience</span> for your next campaign?
              </h3>
              <p className="text-[color:var(--muted)] mt-3 max-w-2xl mx-auto">
                Share your ICP and regions — we’ll source, validate, and deliver a CRM-ready list in days.
              </p>
              <div className="mt-6 flex items-center justify-center gap-3">
                <Link
                  prefetch
                  href="/custom-order"
                  className="inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold bg-[color:var(--brand-primary)] text-white hover:bg-[color:var(--brand-primary-hover)] transition"
                >
                  Start a custom brief
                </Link>
                <Link
                  prefetch
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold border border-[color:var(--divider)] hover:bg-[color:var(--panel)] transition"
                >
                  Contact us
                </Link>
              </div>
            </motion.div>
          </section>

          <div className="h-10 md:h-0" />
        </div>
      </div>

      <Footer />
    </main>
  );
}

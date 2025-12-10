"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";

// Async animation helpers
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
  viewport: { once: true, amount: 0.2 },
});

const gridStagger = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

const formatSize = (bytes) => {
  if (!bytes) return "—";
  if (bytes >= 1_000_000) return `${(bytes / 1_000_000).toFixed(1)} MB`;
  if (bytes >= 1_000) return `${(bytes / 1_000).toFixed(0)} KB`;
  return `${bytes} B`;
};

const formatUpdated = (value) => {
  if (!value) return "Recently";
  const date = typeof value === "string" ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) return "Recently";
  return date.toLocaleDateString("en-GB", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export default function HomePage() {
  const [datasets, setDatasets] = useState([]);
  const displayedDatasets = useMemo(() => {
    if (!datasets || datasets.length === 0) return [];
    const copy = [...datasets];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, 8);
  }, [datasets]);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/datasets")
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) setDatasets(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (!cancelled) setDatasets([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors">
      {/* top navbar (full width) */}
      <Navbar />

      {/* Body: Sidebar + Content grid */}
      <div className="lg:grid lg:grid-cols-[240px_1fr]">
        {/* Left navigation (sticky) */}
        <Sidebar />

        {/* Content column */}
        <div className="w-full">
          {/* hero */}
          <section className="max-w-8xl mx-auto px-6 md:px-10 pt-4 pb-2">
            <div
              className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)]
                         backdrop-blur shadow-[0_10px_40px_-20px_rgba(0,0,0,0.5)]
                         p-6 md:p-10 grid lg:grid-cols-2 gap-10 relative transition-colors"
            >
              <motion.div {...fadeUp(0.05)} className="space-y-6">
                <div className="flex flex-wrap gap-2">
                  {[
                    "Verified Records",
                    "Instant Download",
                    "Privacy-First",
                  ].map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[color:var(--chip-border)] bg-[color:var(--chip-bg)]
                                 px-3 py-1 text-xs text-[color:var(--muted)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
                  Data that drives your next{" "}
                  <span className="text-[color:var(--primary,#7c8d84)]">
                    customer.
                  </span>
                </h1>

                <p className="text-[color:var(--muted)] max-w-xl">
                  Accurate, campaign-ready B2B & B2C datasets with instant
                  access and clear pricing. Built for marketers, founders, and
                  sales teams who need results—fast. Every dataset is verified,
                  cleaned, and enriched with up-to-date business signals for
                  maximum deliverability. Download in seconds, import directly
                  into your CRM, and start targeting audiences that actually
                  convert. From local SMEs to global enterprise lists—PixelLeads
                  makes high-quality data accessible to everyone.
                </p>

                <div className="flex flex-wrap gap-4">
                  <a
                    href="/datasets"
                    className="inline-flex items-center justify-center rounded-xl px-5 py-3 font-semibold bg-[color:var(--brand-primary)] text-white hover:bg-[color:var(--brand-primary-hover)] transition"
                  >
                    Browse Datasets
                  </a>
                  <a
                    href="/order"
                    className="inline-flex items-center justify-center rounded-xl px-5 py-3 font-semibold border border-[color:var(--divider)] hover:bg-[color:var(--panel)] transition"
                  >
                    Order Now
                  </a>
                </div>
              </motion.div>

              {/* hero image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className="relative"
              >
                <div className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-3 transition-colors">
                  <div className="rounded-xl overflow-hidden border border-[color:var(--card-border)]">
                    <div className="aspect-[16/10] relative">
                      <Image
                        src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80"
                        alt="Analytics dashboard preview"
                        fill
                        priority
                        sizes="(min-width:1024px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <span className="block text-xs text-[color:var(--muted)] mt-3">
                    Preview of dataset analytics & downloads.
                  </span>
                </div>
              </motion.div>
            </div>
          </section>

          {/* feature trio */}
          <section className="max-w-8xl mx-auto px-6 md:px-10 py-12 md:py-20">
            <div className="grid md:grid-cols-3 gap-6">
              {[
                [
                  "✅",
                  "Curated & Verified",
                  "Syntax checks, dedupe, bounce-safe email signals, and spot QA keep lists campaign-ready.",
                ],
                [
                  "⚡",
                  "Instant Access",
                  "Download standard packs within minutes, formatted for your CRM or ad tools.",
                ],
                [
                  "👩‍💻",
                  "Human Support",
                  "Chat or email for targeting advice, imports, and fast corrections where needed.",
                ],
              ].map(([icon, title, desc], i) => (
                <motion.div
                  key={title}
                  {...fadeUp(i * 0.05)}
                  className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] backdrop-blur p-6 transition-colors"
                >
                  <div className="text-2xl mb-3">{icon}</div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="text-sm text-[color:var(--muted)] mt-2">
                    {desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* how it works */}
          <section className="max-w-8xl mx-auto px-6 md:px-10 pb-12 md:pb-20">
            <motion.h2
              {...fadeUp()}
              className="text-2xl md:text-3xl font-bold mb-6"
            >
              How Pixelleads works
            </motion.h2>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                [
                  "Choose a package or custom brief",
                  "Pick a plan or request a custom audience.",
                ],
                [
                  "We source & clean",
                  "Validations, normalization, and formatting for your stack.",
                ],
                [
                  "Quality check",
                  "Manual spot checks + automated rules to keep noise low.",
                ],
                [
                  "Deliver & support",
                  "Instant downloads + help with imports & segmenting.",
                ],
              ].map(([t, d], i) => (
                <motion.div
                  key={t}
                  {...fadeUp(0.04 * i)}
                  className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-5 transition-colors"
                >
                  <div className="text-sm text-teal-300/90 mb-2">
                    Step {i + 1}
                  </div>
                  <h3 className="font-semibold">{t}</h3>
                  <p className="text-sm text-[color:var(--muted)] mt-2">{d}</p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* catalog */}
          <section
            id="catalog"
            className="max-w-8xl mx-auto px-6 md:px-10 pb-12 md:pb-20"
          >
            <div className="flex items-end justify-between mb-5">
              <motion.h2
                {...fadeUp()}
                className="text-2xl md:text-3xl font-bold"
              >
                Popular Datasets
              </motion.h2>
              <a
                href="/datasets"
                className="text-sm text-teal-400 hover:underline"
              >
                View all →
              </a>
            </div>
            <motion.div
              variants={gridStagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7"
            >
              {(displayedDatasets || []).map((d) => (
                <motion.article
                  key={d.slug}
                  variants={cardVariant}
                  whileHover={{
                    y: -8,
                    scale: 1.02,
                    rotateX: 1.5,
                    rotateY: -1.5,
                    transition: { type: "spring", stiffness: 220, damping: 18 },
                  }}
                  whileTap={{ scale: 0.99, y: 0 }}
                  style={{ transformPerspective: 900 }}
                  className="group relative flex min-h-[360px] flex-col rounded-3xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] overflow-hidden transition-colors shadow-[0_16px_40px_rgba(0,0,0,0.2)] hover:border-[color:var(--brand-primary)]/80"
                >
                  <motion.div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    animate={{
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                    }}
                    transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 20% 20%, rgba(124,209,190,0.14), transparent 32%), radial-gradient(circle at 80% 20%, rgba(56,189,248,0.12), transparent 32%), linear-gradient(135deg, rgba(124,209,190,0.15), rgba(56,189,248,0.08), transparent)",
                      backgroundSize: "200% 200%",
                    }}
                  />
                  {/* Cover */}
                  <div className="w-full h-28 bg-gradient-to-br from-emerald-200 via-teal-200 to-indigo-300 dark:from-emerald-900/80 dark:via-teal-900/80 dark:to-indigo-900/85" />

                  <div className="p-6 md:p-7 flex-1 flex flex-col gap-5">
                    {/* Title + Description */}
                    <div>
                      <Link
                        href={`/datasets/${d.slug}`}
                        className="inline-flex items-center gap-2 hover:underline"
                      >
                        <h3 className="text-lg font-semibold">{d.title}</h3>
                      </Link>
                      <p className="mt-1 text-xs text-[color:var(--muted)]">
                        File: {d.fileName} • {d.fileExt || "XLSX"} •{" "}
                        {formatSize(d.fileSize)}
                      </p>
                      {d.description && (
                        <p className="mt-1 text-sm text-[color:var(--muted)]">
                          {d.description}
                        </p>
                      )}
                    </div>

                    {/* Tags */}
                    {d.tags && d.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {d.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[color:var(--chip-border)] px-3 py-1 text-[11px] text-[color:var(--muted)] bg-[color:var(--panel)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Price */}
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-[color:var(--muted)]">
                          Updated
                        </span>
                        <span className="font-semibold">
                          {formatUpdated(d.updatedAt)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-[color:var(--muted)]">
                          Price
                        </span>
                        <span className="font-semibold text-[color:var(--primary,#b7d1c7)]">
                          {d.priceAmount ? `$${d.priceAmount}` : "Contact"}
                        </span>
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="mt-auto space-y-3 pt-2 border-t border-[color:var(--divider)]/30">
                      <div className="flex gap-3">
                        <Link
                          href={`/datasets/${d.slug}`}
                          className="flex-1 inline-flex items-center justify-center rounded-full px-4 py-3 text-sm font-semibold bg-[color:var(--brand-primary)] text-white hover:bg-[color:var(--brand-primary-hover)] transition"
                        >
                          Preview
                        </Link>
                        <a
                          href={`/checkout?dataset=${d.slug}`}
                          className="inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold border border-[color:var(--card-border)] hover:border-[color:var(--primary,#b7d1c7)]/70 transition"
                        >
                          Buy
                        </a>
                      </div>
                      <a
                        href={`/datasets/${d.slug}#sample`}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold border border-[color:var(--card-border)] hover:border-[color:var(--brand-primary)]/70 transition"
                      >
                        Download sample
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </section>

          {/* contact */}
          <section
            id="contact"
            className="max-w-8xl mx-auto px-6 md:px-10 pb-28"
          >
            <motion.h2
              {...fadeUp()}
              className="text-2xl md:text-3xl font-bold mb-6"
            >
              Contact & Custom Orders
            </motion.h2>
            <div className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 transition-colors">
              <p className="text-[color:var(--muted)]">
                Email{" "}
                <a
                  href="mailto:support@pixelleads.store"
                  className="text-teal-400 underline"
                >
                  support@pixelleads.store
                </a>{" "}
                or WhatsApp{" "}
                <a
                  href="https://wa.me/+601112907182?text=Hi, I'm looking for leads. Are you available?"
                  target="_blank"
                  className="text-teal-400 underline"
                  rel="noreferrer"
                >
                  +60 1112 907 182
                </a>
                .
              </p>
              <p className="text-[color:var(--muted)] text-sm mt-2">
                We typically reply within a few hours.
              </p>
            </div>
          </section>

          {/* spacer for mobile floating bar (if you keep it) */}
          <div className="h-[88px] md:hidden" />
        </div>
      </div>

      {/* footer (full width) */}
      <Footer />
    </main>
  );
}

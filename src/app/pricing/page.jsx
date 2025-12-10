"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

/* ------------------ animations ------------------ */
const fade = (d = 0) => ({
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay: d },
  viewport: { once: true, amount: 0.15 },
});
const cardVariants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

/* ------------------ data ------------------ */
const COUNTRY_PRESETS = [
  { label: "US, CA, UK — Auto Dealers", value: "US,CA,UK:Auto Dealers" },
  { label: "Gulf — Hospitality & Travel", value: "AE,SA,QA,OM:Hospitality" },
  { label: "Europe — SaaS Decision Makers", value: "EU:SaaS DM" },
  { label: "South Asia — FMCG Retail", value: "BD,IN,PK:FMCG Retail" },
  { label: "Global — Healthcare", value: "GLOBAL:Healthcare" },
];

const LEAD_TYPES = [
  "B2B Emails",
  "B2C Emails",
  "Direct Dials",
  "WhatsApp",
  "LinkedIn",
  "Mixed (B2B + B2C)",
];

const PRICE_TIERS = [
  {
    group: "Small datasets",
    sku: "small",
    items: [
      { label: "5K records", quantity: 5000, price: 25 },
      { label: "10K records", quantity: 10000, price: 50 },
      { label: "20K records", quantity: 20000, price: 90 },
      { label: "30K records", quantity: 30000, price: 130 },
      { label: "40K records", quantity: 40000, price: 170 },
      { label: "50K records", quantity: 50000, price: 200 },
    ],
  },
  {
    group: "Medium datasets",
    sku: "medium",
    items: [
      { label: "60K records", quantity: 60000, price: 240 },
      { label: "75K records", quantity: 75000, price: 300 },
      { label: "90K records", quantity: 90000, price: 360 },
      { label: "100K records", quantity: 100000, price: 400 },
      { label: "150K records", quantity: 150000, price: 520 },
      { label: "200K records", quantity: 200000, price: 600 },
      { label: "250K records", quantity: 250000, price: 650 },
      { label: "300K records", quantity: 300000, price: 680 },
    ],
  },
  {
    group: "Large datasets",
    sku: "large",
    items: [
      { label: "400K records", quantity: 400000, price: 690 },
      { label: "500K records", quantity: 500000, price: 700 },
      { label: "600K records", quantity: 600000, price: 800 },
      { label: "700K records", quantity: 700000, price: 900 },
      { label: "800K records", quantity: 800000, price: 1000 },
      { label: "900K records", quantity: 900000, price: 1100 },
      { label: "1M records", quantity: 1000000, price: 1200 },
    ],
  },
  {
    group: "Extra-Large datasets",
    sku: "xl",
    items: [
      { label: "1.5M records", quantity: 1500000, price: 1600 },
      { label: "2M records", quantity: 2000000, price: 2000 },
      { label: "3M records", quantity: 3000000, price: 2700 },
      { label: "5M records", quantity: 5000000, price: 3800 },
      { label: "10M records", quantity: 10000000, price: 6000 },
    ],
  },
];

const TIER_FEATURES = {
  small: [
    "Cleaned emails + phones where public",
    "CSV/XLSX export, ready for CRM upload",
    "Light dedupe vs. past purchases",
    "Support via email",
  ],
  medium: [
    "Bounce-safe emails + enrichment fields",
    "Geo/industry filters honored per brief",
    "2x replacement window for bounces",
    "Support via chat + email",
  ],
  large: [
    "Regional suppression + domain-level dedupe",
    "Priority QA pass before delivery",
    "Fast corrections (48h) where needed",
    "Account manager (shared)",
  ],
  xl: [
    "Custom schema + tagging per system",
    "Watermarked exports per buyer",
    "SLA: 24h corrections & re-pulls",
    "Account manager (dedicated)",
  ],
};

/* ------------------ tier card ------------------ */
function TierCard({ tier, groupSku, buildOrderHref }) {
  const features = TIER_FEATURES[groupSku] || [];
  const orderHref = buildOrderHref({
    plan: groupSku,
    quantity: tier.quantity,
    price: tier.price,
    budget: `$${tier.price}`,
  });

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{
        y: -8,
        scale: 1.02,
        rotateX: 1.5,
        rotateY: -1.5,
        transition: { type: "spring", stiffness: 220, damping: 18 },
      }}
      whileTap={{ scale: 0.99, y: 0 }}
      style={{ transformPerspective: 900 }}
      className="group relative overflow-hidden rounded-3xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] shadow-[0_16px_40px_rgba(0,0,0,0.15)] hover:shadow-[0_20px_52px_rgba(0,0,0,0.25)] hover:border-[color:var(--brand-primary)]/80 transition flex flex-col min-h-[340px] md:min-h-[380px]"
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(124,209,190,0.14), transparent 32%), radial-gradient(circle at 80% 20%, rgba(56,189,248,0.12), transparent 32%), linear-gradient(135deg, rgba(124,209,190,0.15), rgba(56,189,248,0.08), transparent)",
          backgroundSize: "200% 200%",
        }}
      />
      <div className="h-24 bg-gradient-to-br from-emerald-200 via-teal-200 to-indigo-300 dark:from-emerald-900/80 dark:via-teal-900/80 dark:to-indigo-900/85 border-b border-[color:var(--card-border)] flex items-center justify-between px-5 text-white">
        <div>
          <p className="text-[11px] uppercase tracking-[0.08em] text-white/80">
            {groupSku}
          </p>
          <h4 className="text-lg font-semibold text-white">{tier.label}</h4>
        </div>
        <div className="text-right">
          <div className="text-2xl font-extrabold text-white drop-shadow-sm">
            ${tier.price}
          </div>
          <div className="text-[11px] text-white/75">one-time</div>
        </div>
      </div>

      <div className="p-5 flex flex-col gap-4">
        <div className="text-[12px] text-[color:var(--muted)] leading-relaxed">
          Includes {tier.label.replace("records", "contacts")} with bounce-safe emails where
          available. CSV/XLSX download ready for your CRM or ad tools.
        </div>

        {features.length > 0 && (
          <ul className="space-y-1.5 text-sm text-[color:var(--text)]">
            {features.map((f) => (
              <li key={f} className="flex gap-2">
                <span className="text-teal-400/90 mt-[2px]">→</span>
                <span className="text-[color:var(--muted)]">{f}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex gap-2">
          <Link
            href={orderHref}
            prefetch
            className="flex-1 inline-flex items-center justify-center rounded-full px-3 py-2.5 text-sm font-semibold bg-[color:var(--brand-primary)] text-white hover:bg-[color:var(--brand-primary-hover)] transition"
          >
            Order
          </Link>
          <Link
            href={`/datasets?q=${encodeURIComponent(tier.label)}`}
            prefetch
            className="inline-flex items-center justify-center rounded-full px-3 py-2.5 text-sm font-semibold border border-[color:var(--divider)] hover:bg-[color:var(--panel)] transition"
          >
            Preview
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

/* ------------------ page ------------------ */
export default function PricingPage() {
  // Custom Order (left)
  const [industry, setIndustry] = useState(COUNTRY_PRESETS[0].value);
  const [leadType, setLeadType] = useState("B2B Emails");
  const [quantity, setQuantity] = useState(1000);
  const [budget, setBudget] = useState("");

  // Build /order?... so the stepper can prefill
  const buildOrderHref = (extra = {}) => {
    const params = new URLSearchParams({
      industry,
      leadType,
      quantity: String(quantity),
      ...(budget ? { budget } : {}),
      ...(extra || {}),
      plan: extra?.plan || "custom",
      price: extra?.price ?? "",
    });
    return `/order?${params.toString()}`;
  };

  const handlePresetFill = (preset) => {
    setIndustry(preset);
  };

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors">
      <Navbar />

      <div className="lg:grid lg:grid-cols-[240px_1fr]">
        <Sidebar />

        <div className="w-full">
          {/* HERO */}
          <section className="max-w-8xl mx-auto px-6 md:px-10 pt-6 md:pt-10 pb-6">
            <motion.div
              {...fade(0.02)}
              className="relative overflow-hidden rounded-3xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-10"
            >
              <div className="absolute -left-10 -top-10 w-80 h-80 rounded-full blur-3xl bg-teal-400/10" />
              <div className="absolute -right-12 -bottom-12 w-96 h-96 rounded-full blur-3xl bg-cyan-400/10" />
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap gap-2">
                  {["4B+ records", "190+ countries", "Instant downloads"].map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[color:var(--chip-border)] bg-[color:var(--chip-bg)] px-3 py-1 text-xs text-[color:var(--muted)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
                  Simple pricing, <span className="text-teal-400">campaign-ready</span> data.
                </h1>
                <p className="text-[color:var(--muted)] max-w-3xl">
                  Pick a package or create a custom brief. Clicking Order Now or Place Order
                  will open the stepper and pre-fill all your choices.
                </p>
              </div>
            </motion.div>
          </section>

          {/* CONTENT */}
          <section className="max-w-8xl mx-auto px-6 md:px-10 pb-20">
            <div className="grid lg:grid-cols-[340px_1fr] gap-6">
              {/* Custom Order panel */}
              <motion.aside
                {...fade(0.04)}
                className="h-max rounded-2xl border border-[color:var(--card-border)] bg-white text-[#0b1511] p-5 sticky top-20 space-y-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold">Custom Order</h3>
                    <p className="text-xs text-[color:var(--muted)] mt-1">
                      Set your country/industry, lead type, and quantity. Clicking <b>Place Order</b> will prefill the
                      order stepper—just review and complete the rest.
                    </p>
                  </div>
                  <span className="text-[10px] rounded-full border border-[color:var(--card-border)] px-2 py-1 text-[color:var(--muted)]">
                    Prefill
                  </span>
                </div>

                <div className="grid gap-3 text-sm">
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-[#334155]">Country / Industry</label>
                    <input
                      list="custom-country-industry"
                      className="w-full rounded-xl bg-white border border-[color:var(--divider)] px-3 py-2 text-[color:var(--text)] focus:outline-none focus:ring-2 focus:ring-[color:var(--brand-primary)]/40"
                      value={industry}
                      onChange={(e) => handlePresetFill(e.target.value)}
                      placeholder="Type or pick a preset"
                    />
                    <datalist id="custom-country-industry">
                      {COUNTRY_PRESETS.map((c) => (
                        <option key={c.value} value={c.value}>
                          {c.label}
                        </option>
                      ))}
                    </datalist>
                    <div className="flex flex-wrap gap-2 text-[11px] text-[#475569]">
                      {COUNTRY_PRESETS.slice(0, 3).map((c) => (
                        <button
                          key={`chip-${c.value}`}
                          type="button"
                          onClick={() => handlePresetFill(c.value)}
                          className="rounded-full border border-[color:var(--divider)] bg-white px-3 py-1 hover:border-[color:var(--brand-primary)]/70 transition"
                        >
                          {c.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-[#334155]">Lead Type / Targeting</label>
                    <select
                      className="w-full rounded-xl bg-white border border-[color:var(--divider)] px-3 py-2 text-[color:var(--text)] focus:outline-none focus:ring-2 focus:ring-[color:var(--brand-primary)]/40"
                      value={leadType}
                      onChange={(e) => setLeadType(e.target.value)}
                    >
                      {LEAD_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-[#334155]">Lead Quantity</label>
                    <input
                      type="number"
                      min={500}
                      step={100}
                      className="w-full rounded-xl bg-white border border-[color:var(--divider)] px-3 py-2 text-[color:var(--text)] focus:outline-none focus:ring-2 focus:ring-[color:var(--brand-primary)]/40"
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value || 0))}
                    />
                    <div className="text-[11px] text-[#475569]">
                      Minimum 500. For 100k+, choose Enterprise.
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-[#334155]">Budget (optional)</label>
                    <input
                      type="text"
                      placeholder="e.g., $3,000"
                      className="w-full rounded-xl bg-white border border-[color:var(--divider)] px-3 py-2 text-[color:var(--text)] focus:outline-none focus:ring-2 focus:ring-[color:var(--brand-primary)]/40"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                    />
                  </div>
                </div>

                <div className="pt-1 flex gap-2">
                  <Link
                    href={buildOrderHref()}
                    prefetch
                    className="inline-flex flex-1 items-center justify-center rounded-xl px-4 py-2.5 font-semibold bg-[color:var(--brand-primary)] text-white hover:bg-[color:var(--brand-primary-hover)] transition"
                  >
                    Place Order
                  </Link>
                  <Link
                    href="/contact"
                    prefetch
                    className="inline-flex items-center justify-center rounded-xl px-4 py-2.5 font-semibold border border-[color:var(--divider)] hover:bg-[color:var(--panel)] transition"
                  >
                    Talk to Sales
                  </Link>
                </div>
              </motion.aside>

              {/* Plans grid */}
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl md:text-2xl font-bold">Packages</h2>
                  <div className="text-xs text-[color:var(--muted)]">
                    Fixed, transparent pricing by dataset size.
                  </div>
                </div>

                {PRICE_TIERS.map((group) => (
                  <div key={group.sku} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold">{group.group}</h3>
                      <span className="text-[11px] text-[color:var(--muted)]">
                        One-time purchase → Instant delivery
                      </span>
                    </div>
                    <div className="grid sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                      {group.items.map((tier) => (
                        <TierCard
                          key={`${group.sku}-${tier.label}`}
                          tier={tier}
                          groupSku={group.sku}
                          buildOrderHref={(extra) => buildOrderHref({ ...extra })}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <div className="h-10 md:h-0" />
        </div>
      </div>

      <Footer />
    </main>
  );
}

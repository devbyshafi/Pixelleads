"use client";

import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

const fade = (d = 0) => ({
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay: d },
  viewport: { once: true, amount: 0.2 },
});

const faqs = [
  {
    category: "General",
    items: [
      {
        q: "What do I get when I buy a dataset?",
        a: "You receive a CSV/XLSX file with cleaned contact rows, ready for CRM upload. Each row typically includes name, title, company, industry, location, email, phone/WhatsApp when public, enrichment signals (tech stack, headcount, revenue range), plus a data dictionary. We also include a short usage note so you know how it was validated and any filters applied.",
      },
      {
        q: "How fast is delivery?",
        a: "Instant for standard packs. Custom briefs ship in 1–3 business days depending on scope and regions. Before work starts, we confirm the ETA, your exact filters, and the expected field coverage so there are no surprises. Rush options are available for time-sensitive campaigns.",
      },
      {
        q: "Do you replace bounces?",
        a: "Yes. If you hit hard bounces above the coverage threshold for your tier, we provide replacements within the correction window (typically 7–14 days for standard packs, faster for large/XL tiers). Share the bounce codes or a sample file and we’ll reissue replacements promptly.",
      },
    ],
  },
  {
    category: "Quality & Compliance",
    items: [
      {
        q: "How is data validated?",
        a: "We run multi-step checks: MX/SMTP pings where allowed, disposable/role filtering, deduplication against prior deliveries, enrichment consistency checks, and recency scoring for phones/WhatsApp where public. We remove obvious traps and stale signals before you receive the file.",
      },
      {
        q: "Is usage compliant?",
        a: "We source from public/consented signals and expect users to follow local outreach rules. Opt-outs are honored, and regional suppression can be applied on request. We recommend complying with CAN-SPAM/GDPR/PECR style rules: include sender details, honor unsubscribes, and target only relevant recipients.",
      },
      {
        q: "Can you exclude our existing customers?",
        a: "Yes. Provide suppression domains, existing customer lists, or specific do-not-contact fields. We’ll remove them before delivery on custom briefs and keep them suppressed for future refreshes if you ask.",
      },
    ],
  },
  {
    category: "Ordering & Support",
    items: [
      {
        q: "How do I request a custom dataset?",
        a: "Use the Order page to share region, industry, titles, seniority, tech/firmographic filters, and desired volume. We’ll reply with a fixed quote, ETA, and a proposed field list to confirm before we start. You can also reach us via Quick Contact or WhatsApp for faster scoping.",
      },
      {
        q: "What formats do you support?",
        a: "CSV and XLSX by default. We can also map columns to your CRM (Salesforce/HubSpot), deliver JSON, or split files by region/segment for easier imports. If you need custom headers or a sample row, let us know before delivery.",
      },
      {
        q: "How do I get help after purchase?",
        a: "Reply to your delivery email or reach us via the Contact page. For larger tiers you’ll have a dedicated manager with faster SLA and scheduled syncs. Need corrections or replacements? Send the bounce/error sample and we typically respond same business day.",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors">
      <Navbar />

      <div className="lg:grid lg:grid-cols-[240px_1fr]">
        <Sidebar />

        <div className="w-full">
          {/* Hero */}
          <section className="max-w-8xl mx-auto px-6 md:px-10 pt-8 pb-6">
            <motion.div
              {...fade(0.05)}
              className="relative overflow-hidden rounded-3xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-10"
            >
              <div className="absolute -left-12 -top-16 w-72 h-72 rounded-full blur-3xl bg-teal-400/10" />
              <div className="absolute -right-16 -bottom-20 w-80 h-80 rounded-full blur-3xl bg-cyan-400/10" />
              <div className="relative space-y-4">
                <p className="text-sm uppercase tracking-[0.12em] text-[color:var(--muted)]">
                  FAQ
                </p>
                <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
                  Answers to common questions.
                </h1>
                <p className="text-[color:var(--muted)] max-w-3xl">
                  Everything you need to know about datasets, delivery, quality, pricing,
                  and support. If you don’t see your question here, drop us a note and
                  we’ll respond quickly.
                </p>
              </div>
            </motion.div>
          </section>

          {/* FAQ Accordions */}
          <section className="max-w-8xl mx-auto px-6 md:px-10 pb-16 space-y-8">
            {faqs.map((block, idx) => (
              <motion.div
                key={block.category}
                {...fade(0.05 * idx)}
                className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-5 md:p-6"
              >
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-xl font-semibold">{block.category}</h2>
                  <span className="text-xs text-[color:var(--muted)]">
                    {block.items.length} Qs
                  </span>
                </div>
                <div className="divide-y divide-[color:var(--divider)]/60">
                  {block.items.map((item, i) => (
                    <details
                      key={item.q}
                      className="group py-3"
                      open={idx === 0 && i === 0}
                    >
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-left">
                        <div>
                          <p className="font-semibold">{item.q}</p>
                        </div>
                        <span className="text-[color:var(--muted)] transition-transform group-open:rotate-180">
                          ▾
                        </span>
                      </summary>
                      <div className="mt-2 text-[color:var(--muted)] text-base leading-relaxed">
                        {item.a}
                      </div>
                    </details>
                  ))}
                </div>
              </motion.div>
            ))}
          </section>

          {/* CTA */}
          <section className="max-w-8xl mx-auto px-6 md:px-10 pb-16">
            <motion.div
              {...fade(0.1)}
              className="rounded-3xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
            >
              <div>
                <h3 className="text-2xl font-semibold">Still need help?</h3>
                <p className="text-[color:var(--muted)] mt-1">
                  Tell us about your target region, industry, titles, and volume.
                  We’ll reply with a quote and ETA.
                </p>
              </div>
              <div className="flex gap-3">
                <a
                  href="/order"
                  className="inline-flex items-center justify-center rounded-xl px-5 py-3 font-semibold bg-[color:var(--brand-primary)] text-white hover:bg-[color:var(--brand-primary-hover)] transition"
                >
                  Start an order
                </a>
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-xl px-5 py-3 font-semibold border border-[color:var(--card-border)] hover:bg-[color:var(--panel)] transition"
                >
                  Contact us
                </a>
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

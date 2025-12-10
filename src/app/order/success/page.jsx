// app/order/success/page.jsx
"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import Footer from "../../components/Footer";

const fade = (d = 0) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay: d },
});

function OrderSuccessInner() {
  const params = useSearchParams();
  const id = params.get("id") || "mock_100001";
  const slug = params.get("slug") || "sample-dataset-1";
  const name = params.get("name") || "Customer";
  const email = params.get("email") || "you@example.com";
  const title = params.get("title") || "Malaysia Tech Startups (Mock)";
  const amount = params.get("amount") || "3500";
  const currency = params.get("currency") || "BDT";

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors">
      <Navbar />
      <div className="lg:grid lg:grid-cols-[240px_1fr]">
        <Sidebar />

        <div className="w-full">
          <section className="max-w-5xl mx-auto px-6 md:px-10 pt-12 pb-20 relative">
            <motion.div
              {...fade(0)}
              className="relative rounded-3xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-8 md:p-12 overflow-hidden"
            >
              <div className="absolute -left-10 -top-10 w-80 h-80 rounded-full blur-3xl bg-teal-400/10" />
              <div className="absolute -right-12 -bottom-12 w-96 h-96 rounded-full blur-3xl bg-cyan-400/10" />

              <div className="relative z-10 text-center">
                <div className="mx-auto mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[color:var(--brand-primary)]/20 border border-[color:var(--brand-primary)]/40 text-[color:var(--brand-primary)]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-8 w-8"
                  >
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3">
                  Order Confirmed!
                </h1>
                <p className="text-[color:var(--muted)] max-w-xl mx-auto">
                  Thank you,{" "}
                  <span className="font-semibold text-[color:var(--foreground)]">
                    {name}
                  </span>
                  . We’ve received your order for{" "}
                  <span className="font-semibold text-teal-400">{title}</span>.
                </p>
              </div>

              {/* Order summary */}
              <div className="mt-10 mx-auto max-w-md rounded-2xl border border-[color:var(--divider)] bg-[color:var(--panel)] p-6 text-sm">
                <div className="flex justify-between mb-2">
                  <span className="text-[color:var(--muted)]">Order ID</span>
                  <span className="font-medium">{id}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-[color:var(--muted)]">Email</span>
                  <span className="font-medium">{email}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-[color:var(--muted)]">Dataset</span>
                  <span className="font-medium truncate max-w-[180px] text-right">
                    {title}
                  </span>
                </div>
                <div className="flex justify-between border-t mt-3 pt-3">
                  <span className="font-semibold">Total Paid</span>
                  <span className="font-bold text-teal-400">
                    {currency} {Number(amount).toLocaleString()}
                  </span>
                </div>
              </div>

              {/* CTA buttons */}
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                <Link
                  href={`/datasets/${slug}`}
                  className="rounded-xl border border-[color:var(--divider)] bg-[color:var(--card-bg)] hover:bg-[color:var(--panel)] px-5 py-3 text-sm font-semibold transition"
                >
                  View Dataset Details
                </Link>
                <Link
                  href="/datasets"
                  className="rounded-xl px-5 py-3 text-sm font-semibold text-white bg-[color:var(--brand-primary)] hover:bg-[color:var(--brand-primary-hover)] transition"
                >
                  Browse More Datasets
                </Link>
              </div>

              {/* Optional instructions */}
              <div className="mt-12 text-center text-[color:var(--muted)] text-sm">
                <p>
                  You’ll also receive a confirmation email with download
                  instructions. For manual or crypto payments, please follow
                  the steps in your inbox.
                </p>
              </div>
            </motion.div>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="p-8">Loading success details…</div>}>
      <OrderSuccessInner />
    </Suspense>
  );
}

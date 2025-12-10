// app/checkout/page.jsx
"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";

/* -------- Animations -------- */
const fade = (d = 0) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay: d },
});

/* -------- Utils -------- */
function formatBDT(n) {
  try {
    return new Intl.NumberFormat("en-BD", {
      style: "currency",
      currency: "BDT",
      maximumFractionDigits: 0,
    }).format(n);
  } catch {
    return `BDT ${n}`;
  }
}

/* -------- Page (inner) -------- */
function CheckoutInner() {
  const params = useSearchParams();
  const slug = params.get("slug") || "";

  const [dataset, setDataset] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    method: "card",
  });
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    fetch(`/api/datasets/page?slug=${encodeURIComponent(slug)}`)
      .then((r) => r.json())
      .then((j) => setDataset(j.dataset || null))
      .catch(() => setDataset(null))
      .finally(() => setLoading(false));
  }, [slug]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/orders/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug,
        name: form.name,
        email: form.email,
        company: form.company,
        method: form.method, // "manual" | "card" | "crypto"
      }),
    });
    const json = await res.json();
    if (!json.ok) {
      alert("Order failed: " + (json.error || "Unknown error"));
      return;
    }
    if (json.order?.instructions) {
      console.log("Payment instructions:", json.order.instructions);
    }
    setSuccess(true);
  };

  // Safely pick price field (supports multiple possible keys)
  const priceBDT =
    (dataset && (dataset.price_bdt ?? dataset.price ?? dataset.price_bdtt)) ||
    0;

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors">
      <Navbar />
      <div className="lg:grid lg:grid-cols-[240px_1fr]">
        <Sidebar />
        <div className="w-full">
          <section className="max-w-7xl mx-auto px-6 md:px-10 pt-10 pb-20">
            <motion.div
              {...fade(0)}
              className="relative overflow-hidden rounded-3xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-10"
            >
              <div className="absolute -left-10 -top-10 w-80 h-80 rounded-full blur-3xl bg-teal-400/10" />
              <div className="absolute -right-12 -bottom-12 w-96 h-96 rounded-full blur-3xl bg-cyan-400/10" />
              <div className="relative z-10">
                <h1 className="text-3xl font-extrabold mb-6">
                  Checkout <span className="text-teal-400">Dataset</span>
                </h1>

                {loading ? (
                  <div className="text-gray-500">Loading dataset info…</div>
                ) : !dataset ? (
                  <div className="text-red-500">Dataset not found.</div>
                ) : success ? (
                  <div className="rounded-xl border border-green-400 bg-green-500/10 p-6 text-green-300 font-medium">
                    ✅ Thank you, your order for{" "}
                    <strong>{dataset.title}</strong> has been received!
                    <div className="mt-3">
                      <Link
                        href="/datasets"
                        className="underline text-green-200 hover:text-green-100"
                      >
                        Back to datasets
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-[1.2fr_1fr] gap-8 items-start">
                    {/* Left form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={form.name}
                          onChange={(e) =>
                            setForm({ ...form, name: e.target.value })
                          }
                          required
                          className="w-full border rounded-lg px-3 py-2 bg-[color:var(--panel)]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">
                          Email
                        </label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                          }
                          required
                          className="w-full border rounded-lg px-3 py-2 bg-[color:var(--panel)]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">
                          Company (optional)
                        </label>
                        <input
                          type="text"
                          value={form.company}
                          onChange={(e) =>
                            setForm({ ...form, company: e.target.value })
                          }
                          className="w-full border rounded-lg px-3 py-2 bg-[color:var(--panel)]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">
                          Payment Method
                        </label>
                        <select
                          value={form.method}
                          onChange={(e) =>
                            setForm({ ...form, method: e.target.value })
                          }
                          className="w-full border rounded-lg px-3 py-2 bg-[color:var(--panel)]"
                        >
                          <option value="manual">Manual (Bank / bKash)</option>
                          <option value="card">Credit / Debit Card</option>
                          <option value="crypto">Crypto (USDT/BTC)</option>
                        </select>
                      </div>

                      <button
                        type="submit"
                        className="mt-4 inline-flex items-center justify-center rounded-xl px-5 py-3 font-semibold bg-[color:var(--brand-primary)] text-white hover:bg-[color:var(--brand-primary-hover)] transition w-full md:w-auto"
                      >
                        Confirm Order
                      </button>
                    </form>

                    {/* Right summary */}
                    <div className="border rounded-2xl p-5 bg-[color:var(--card-bg)] shadow-sm">
                      <h3 className="font-semibold mb-3">Order Summary</h3>
                      <div className="text-sm text-[color:var(--muted)]">
                        <div className="font-medium text-[color:var(--foreground)] mb-1">
                          {dataset.title}
                        </div>
                        <div>{dataset.subtitle}</div>
                      </div>

                      <div className="mt-4 text-sm border-t pt-3">
                        <div className="flex justify-between mb-1">
                          <span>Rows</span>
                          <span>
                            {dataset.row_count?.toLocaleString() || "—"}
                          </span>
                        </div>
                        <div className="flex justify-between mb-1">
                          <span>Columns</span>
                          <span>{dataset.column_count || "—"}</span>
                        </div>
                        <div className="flex justify-between mb-1">
                          <span>Last Updated</span>
                          <span>
                            {dataset.last_updated
                              ? new Date(
                                  dataset.last_updated
                                ).toLocaleDateString()
                              : "—"}
                          </span>
                        </div>
                      </div>

                      <div className="mt-5 text-lg font-bold flex justify-between">
                        <span>Total</span>
                        <span>{formatBDT(priceBDT)}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}

/* -------- Suspense-wrapped export -------- */
export default function CheckoutPage() {
  return (
    <Suspense fallback={<div>Loading checkout...</div>}>
      <CheckoutInner />
    </Suspense>
  );
}

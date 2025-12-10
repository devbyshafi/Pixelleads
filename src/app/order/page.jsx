// app/order/page.jsx
"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import {
  FiUser,
  FiBriefcase,
  FiDatabase,
  FiSliders,
  FiCheckCircle,
  FiArrowRight,
  FiArrowLeft,
  FiSend,
  FiPackage,
} from "react-icons/fi";

const steps = [
  { key: "contact", label: "Contact", icon: <FiUser /> },
  { key: "company", label: "Company", icon: <FiBriefcase /> },
  { key: "dataset", label: "Dataset", icon: <FiDatabase /> },
  { key: "delivery", label: "Delivery", icon: <FiSliders /> },
  { key: "review", label: "Review", icon: <FiCheckCircle /> },
];

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  whatsapp: "",
  company: "",
  website: "",
  country: "",
  category: "",
  region: "",
  volume: "",
  filters: "",
  deadline: "",
  format: "CSV",
  budget: "",
  agree: false,
  plan: "",
  price: "",
};

const PLAN_LABELS = {
  starter: "Starter",
  growth: "Growth",
  pro: "Pro",
  scale: "Scale",
  business: "Business",
  enterprise: "Enterprise",
  enterprise_plus: "Enterprise+",
  small: "Small datasets",
  medium: "Medium datasets",
  large: "Large datasets",
  xl: "Extra-Large datasets",
  custom: "Custom Order",
};

const fade = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.28 } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.2 } },
};

// Converts "US,CA,UK:Auto Dealers" -> { region: "US, CA, UK", category: "Auto Dealers" }
function parseIndustryParam(raw = "") {
  if (!raw) return { region: "", category: "" };
  const [left, right] = raw.split(":");
  return {
    region: (left || "").replaceAll(",", ", ").trim(),
    category: (right || "").trim(),
  };
}

function OrderInner() {
  const params = useSearchParams();

  const [stepIndex, setStepIndex] = useState(0);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null); // {ok, message}

  // ---- Prefill from pricing page (runs once) ----
  useEffect(() => {
    if (!params) return;

    const industry = params.get("industry") || "";
    const leadType = params.get("leadType") || "";
    const quantity = params.get("quantity") || "";
    const budget = params.get("budget") || "";
    const plan = params.get("plan") || "";
    const price = params.get("price") || "";
    const intent = params.get("intent") || ""; // optional

    const { region, category: categoryFromIndustry } =
      parseIndustryParam(industry);

    setForm((f) => ({
      ...f,
      category: categoryFromIndustry || leadType || f.category,
      region: region || f.region,
      volume: quantity ? `${quantity}` : f.volume,
      budget: budget || f.budget,
      plan: plan || f.plan,
      price: price ? String(price) : f.price,
    }));

    if (intent === "question") {
      setStepIndex(0);
    } else if (industry || leadType || quantity || budget || plan) {
      setStepIndex(2);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // once on mount

  const current = steps[stepIndex];
  const set = (patch) => setForm((f) => ({ ...f, ...patch }));

  const isStepValid = useMemo(() => {
    switch (current.key) {
      case "contact":
        return form.name.trim() && /\S+@\S+\.\S+/.test(form.email);
      case "company":
        return form.company.trim() && form.country.trim();
      case "dataset":
        return form.category.trim() && form.region.trim() && form.volume.trim();
      case "delivery":
        return form.format && form.budget.trim();
      case "review":
        return form.agree;
      default:
        return true;
    }
  }, [current.key, form]);

  const next = () => setStepIndex((i) => Math.min(i + 1, steps.length - 1));
  const prev = () => setStepIndex((i) => Math.max(i - 1, 0));

  async function onSubmit() {
    if (!isStepValid) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const ct = res.headers.get("content-type") || "";
      const payload = ct.includes("application/json")
        ? await res.json()
        : { error: (await res.text()).slice(0, 300) };

      if (res.ok && payload.ok) {
        setResult({ ok: true, message: "Request sent. We’ll reply shortly." });
        setForm(emptyForm);
        setStepIndex(0);
      } else {
        throw new Error(payload?.error || `HTTP ${res.status}`);
      }
    } catch (e) {
      setResult({ ok: false, message: e.message || "Failed to send." });
    } finally {
      setLoading(false);
    }
  }

  const hasPlan = Boolean(form.plan);
  const planLabel = PLAN_LABELS[form.plan] || "";
  const priceLabel = form.price ? `$${form.price}` : "";

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Navbar />
      <div className="lg:grid lg:grid-cols-[240px_1fr]">
        <Sidebar />

        <div className="w-full">
          {/* Header + Stepper */}
          <section className="max-w-7xl mx-auto px-6 md:px-10 pt-8 md:pt-10 pb-6">
            <div className="rounded-3xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-8">
              {/* Selected package chip (if came from pricing) */}
              {hasPlan && (
                <div className="mb-4 flex items-center gap-2 text-sm">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--divider)] bg-[color:var(--chip-bg)] px-3 py-1">
                    <FiPackage className="opacity-80" />
                    Selected:{" "}
                    <strong className="font-semibold">{planLabel}</strong>
                    {priceLabel && (
                      <span className="text-[color:var(--muted)]">
                        ({priceLabel})
                      </span>
                    )}
                  </span>
                  <span className="text-xs text-[color:var(--muted)]">
                    Please complete your contact and delivery details below.
                  </span>
                  <button
                    onClick={() => set({ plan: "", price: "" })}
                    className="text-xs underline decoration-dotted opacity-80 hover:opacity-100"
                  >
                    clear
                  </button>
                </div>
              )}

              {/* Stepper bar */}
              <div className="relative">
                <div className="absolute left-0 right-0 top-5 h-[2px] bg-white/5" />
                <ol className="relative z-10 grid grid-cols-5 gap-3">
                  {steps.map((s, i) => {
                    const active = i === stepIndex;
                    const done = i < stepIndex;
                    return (
                      <li key={s.key} className="flex flex-col items-center">
                        <button
                          onClick={() => (done ? setStepIndex(i) : null)}
                          className={`flex items-center justify-center w-10 h-10 rounded-full border transition
                            ${
                              active
                                ? "border-[color:var(--brand-primary)] text-[color:var(--brand-primary)]"
                                : done
                                ? "border-[color:var(--brand-primary)]/60 bg-[color:var(--brand-primary)]/10 text-[#0f5a3c]"
                                : "border-white/10 text-[color:var(--muted)]"
                            }`}
                          aria-current={active ? "step" : undefined}
                        >
                          {s.icon}
                        </button>
                        <span
                          className={`mt-2 text-xs ${
                            active
                              ? "text-[color:var(--brand-primary)]"
                              : "text-[color:var(--muted)]"
                          }`}
                        >
                          {s.label}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </div>

              {/* Step card */}
              <div className="mt-8 rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6">
                <AnimatePresence mode="wait">
                  <motion.div key={current.key} {...fade}>
                    {current.key === "contact" && (
                      <div className="grid md:grid-cols-2 gap-4">
                        <Field label="Full Name *">
                          <input
                            className="inp"
                            value={form.name}
                            onChange={(e) => set({ name: e.target.value })}
                            placeholder="Your name"
                          />
                        </Field>
                        <Field label="Email *">
                          <input
                            className="inp"
                            value={form.email}
                            onChange={(e) => set({ email: e.target.value })}
                            placeholder="you@company.com"
                          />
                        </Field>
                        <Field label="Phone">
                          <input
                            className="inp"
                            value={form.phone}
                            onChange={(e) => set({ phone: e.target.value })}
                            placeholder="+60 111 290 7182"
                          />
                        </Field>
                        <Field label="WhatsApp">
                          <input
                            className="inp"
                            value={form.whatsapp}
                            onChange={(e) => set({ whatsapp: e.target.value })}
                            placeholder="+60 111 290 7182"
                          />
                        </Field>
                      </div>
                    )}

                    {current.key === "company" && (
                      <div className="grid md:grid-cols-3 gap-4">
                        <Field label="Company *">
                          <input
                            className="inp"
                            value={form.company}
                            onChange={(e) => set({ company: e.target.value })}
                            placeholder="PixelLeads"
                          />
                        </Field>
                        <Field label="Website">
                          <input
                            className="inp"
                            value={form.website}
                            onChange={(e) => set({ website: e.target.value })}
                            placeholder="https://pixelleads.store"
                          />
                        </Field>
                        <Field label="Country *">
                          <input
                            className="inp"
                            value={form.country}
                            onChange={(e) => set({ country: e.target.value })}
                            placeholder="Malaysia"
                          />
                        </Field>
                      </div>
                    )}

                    {current.key === "dataset" && (
                      <div className="grid md:grid-cols-3 gap-4">
                        <Field label="Category *">
                          <input
                            className="inp"
                            value={form.category}
                            onChange={(e) => set({ category: e.target.value })}
                            placeholder="e.g., B2B emails, E-commerce sellers"
                          />
                        </Field>
                        <Field label="Target Region *">
                          <input
                            className="inp"
                            value={form.region}
                            onChange={(e) => set({ region: e.target.value })}
                            placeholder="e.g., Malaysia + SG"
                          />
                        </Field>
                        <Field label="Desired Volume *">
                          <input
                            className="inp"
                            value={form.volume}
                            onChange={(e) => set({ volume: e.target.value })}
                            placeholder="e.g., 50k records"
                          />
                        </Field>
                        <Field label="Filters / Criteria">
                          <textarea
                            className="inp min-h-[110px]"
                            value={form.filters}
                            onChange={(e) => set({ filters: e.target.value })}
                            placeholder="Titles, industries, revenue, tech stack, etc."
                          />
                        </Field>
                      </div>
                    )}

                    {current.key === "delivery" && (
                      <div className="grid md:grid-cols-3 gap-4">
                        <Field label="Deadline (target)">
                          <div className="relative">
                            <input
                              type="date"
                              className="inp pr-12"
                              value={form.deadline}
                              onChange={(e) =>
                                set({ deadline: e.target.value })
                              }
                            />
                            <svg
                              className="w-5 h-5 text-[color:var(--primary,#b7d1c7)] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                              viewBox="0 0 24 24"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden
                            >
                              <rect
                                x="3"
                                y="4"
                                width="18"
                                height="18"
                                rx="2"
                                stroke="currentColor"
                                strokeWidth="1.5"
                              />
                              <path
                                d="M16 2v4M8 2v4M3 10h18"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                        </Field>
                        <Field label="Format">
                          <select
                            className="inp"
                            value={form.format}
                            onChange={(e) => set({ format: e.target.value })}
                          >
                            <option>CSV</option>
                            <option>XLSX</option>
                            <option>Google Sheet</option>
                            <option>JSON</option>
                          </select>
                        </Field>
                        <Field label="Budget (USD) *">
                          <input
                            className="inp"
                            value={form.budget}
                            onChange={(e) => set({ budget: e.target.value })}
                            placeholder="e.g., 300–800"
                          />
                        </Field>
                      </div>
                    )}

                    {current.key === "review" && (
                      <div className="space-y-4">
                        {hasPlan && (
                          <div className="rounded-xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-4">
                            <div className="text-sm text-[color:var(--muted)] mb-1">
                              Package
                            </div>
                            <div className="text-sm">
                              {planLabel}{" "}
                              {priceLabel && <span>— {priceLabel}</span>}
                            </div>
                          </div>
                        )}

                        <ReviewRow
                          title="Contact"
                          lines={[
                            form.name || "—",
                            form.email || "—",
                            form.phone || "—",
                            form.whatsapp || "—",
                          ]}
                        />
                        <ReviewRow
                          title="Company"
                          lines={[
                            form.company || "—",
                            form.website || "—",
                            form.country || "—",
                          ]}
                        />
                        <ReviewRow
                          title="Dataset"
                          lines={[
                            `Category: ${form.category || "—"}`,
                            `Region: ${form.region || "—"}`,
                            `Volume: ${form.volume || "—"}`,
                            `Filters: ${form.filters || "—"}`,
                          ]}
                        />
                        <ReviewRow
                          title="Delivery"
                          lines={[
                            `Deadline: ${form.deadline || "—"}`,
                            `Format: ${form.format || "—"}`,
                            `Budget: ${form.budget || "—"}`,
                          ]}
                        />
                        <label className="flex items-start gap-3 text-sm">
                          <input
                            type="checkbox"
                            checked={form.agree}
                            onChange={(e) => set({ agree: e.target.checked })}
                            className="mt-1 h-4 w-4 rounded border-[color:var(--card-border)] bg-[color:var(--card-bg)]"
                          />
                          <span>
                            I confirm these details are correct and agree to be
                            contacted about this order.
                          </span>
                        </label>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Actions */}
                <div className="mt-6 flex items-center justify-between">
                  <button
                    onClick={prev}
                    disabled={stepIndex === 0}
                    className="btn-secondary disabled:opacity-50"
                  >
                    <FiArrowLeft /> Back
                  </button>

                  {current.key !== "review" ? (
                    <button
                      onClick={next}
                      disabled={!isStepValid}
                      className="btn-primary disabled:opacity-50"
                    >
                      Next <FiArrowRight />
                    </button>
                  ) : (
                    <button
                      onClick={onSubmit}
                      disabled={!isStepValid || loading}
                      className="btn-primary disabled:opacity-50"
                    >
                      {loading ? (
                        "Sending..."
                      ) : (
                        <>
                          Submit Order <FiSend />
                        </>
                      )}
                    </button>
                  )}
                </div>

                {/* Result banner */}
                {result && (
                  <div
                    className={`mt-4 rounded-xl border p-3 text-sm ${
                      result.ok
                        ? "border-[color:var(--brand-primary)]/40 bg-[color:var(--brand-primary)]/10"
                        : "border-rose-500/40 bg-rose-500/10"
                    }`}
                  >
                    {result.message}
                  </div>
                )}
              </div>
            </div>
          </section>

          <div className="h-6" />
        </div>
      </div>

      <Footer />

      {/* Local styles for order form controls to prevent global overrides */}
      <style jsx global>{`
        .inp {
          width: 100%;
          border-radius: 0.75rem;
          padding: 0.7rem 0.9rem;
          background: #ffffff;
          border: 1px solid #e5e7eb;
          color: #0b1511;
          outline: none;
        }
        .inp:focus {
          border-color: rgba(7, 47, 31, 0.45);
          box-shadow: 0 0 0 3px rgba(7, 47, 31, 0.12);
        }
        :root.dark .inp {
          background: var(--panel);
          border: 1px solid var(--card-border);
          color: var(--text);
        }
        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--brand-primary);
          color: #ffffff;
          padding: 0.7rem 1rem;
          border-radius: 0.75rem;
          font-weight: 600;
        }
        .btn-primary:hover {
          background: var(--brand-primary-hover);
        }
        .btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.7rem 1rem;
          border-radius: 0.75rem;
          font-weight: 600;
          border: 1px solid var(--card-border);
          background: var(--card-bg);
          color: var(--text);
        }
        .btn-secondary:hover {
          border-color: rgba(7, 47, 31, 0.5);
        }
      `}</style>
    </main>
  );
}

export default function OrderPage() {
  return (
    <Suspense fallback={<div className="p-8">Loading order…</div>}>
      <OrderInner />
    </Suspense>
  );
}

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm text-[color:var(--muted)]">{label}</span>
      {children}
    </label>
  );
}

function ReviewRow({ title, lines }) {
  return (
    <div className="rounded-xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-4">
      <div className="text-sm text-[color:var(--muted)] mb-1">{title}</div>
      <ul className="text-sm space-y-1">
        {lines.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

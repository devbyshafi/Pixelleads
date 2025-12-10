"use client";

import { useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";

/* Animation helper */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
  viewport: { once: true, amount: 0.2 },
});

export default function RefundPage() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const [form, setForm] = useState({
    name: "",
    email: "",
    orderId: "",
    reason: "",
    company: "",
  });
  const [status, setStatus] = useState({ state: "idle", message: "" });

  function isValidEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!form.name || !form.email || !form.orderId || !form.reason) {
      setStatus({ state: "error", message: "Please fill in all required fields." });
      return;
    }
    if (!isValidEmail(form.email)) {
      setStatus({ state: "error", message: "Please enter a valid email address." });
      return;
    }
    if (form.company) return;

    setStatus({ state: "loading", message: "" });
    try {
      const res = await fetch("/api/sendRefundEmail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          orderId: form.orderId.trim(),
          reason: form.reason.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || data?.ok === false) {
        setStatus({
          state: "error",
          message:
            data?.error ||
            `Email service returned ${res.status}. Please try again or email refund@pixelleads.store`,
        });
        return;
      }

      setStatus({
        state: "success",
        message:
          "Request sent successfully! We’ll email you shortly. Check your spam folder if you don’t see a reply.",
      });
      setForm({ name: "", email: "", orderId: "", reason: "", company: "" });
    } catch (err) {
      setStatus({
        state: "error",
        message:
          err?.message ||
          "Network error. Please check your connection or email refund@pixelleads.store",
      });
    }
  }

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors">
      {/* progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 h-[3px] origin-left bg-teal-400/80 z-[100]"
      />
      <Navbar />

      {/* main layout */}
      <div className="lg:grid lg:grid-cols-[240px_1fr]">
        <Sidebar />

        <div className="w-full">
          {/* hero */}
          <section className="max-w-8xl mx-auto px-6 md:px-10 pt-6 md:pt-8 pb-6">
            <div className="relative overflow-hidden rounded-2xl border border-[color:var(--card-border)] bg-white p-6 md:p-10 transition-colors">
              <div className="absolute -inset-8 -z-10 blur-3xl bg-teal-400/10 rounded-[40px]" />
              <motion.div {...fadeUp(0.02)} className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  {["Fair-Use Policy", "Fast Response", "Secure"].map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[color:var(--chip-border)] bg-[color:var(--chip-bg)] px-3 py-1 text-xs text-[#334155]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
                  Refund <span className="text-teal-400">Policy</span>
                </h1>
                <p className="text-[#334155] max-w-3xl">
                  We aim to be transparent and practical. While digital datasets can’t be “returned” once
                  downloaded, we replace or refund when there’s a clear technical or listing issue. Use the
                  form to open a case — it goes straight to our refund desk.
                </p>
              </motion.div>
            </div>
          </section>

          {/* two-column content */}
          <section className="max-w-8xl mx-auto px-6 md:px-10 pb-24">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* left side: policy info */}
              <div className="space-y-6">
                <motion.div
                  {...fadeUp(0.04)}
                  className="rounded-2xl border border-[color:var(--card-border)] bg-white text-[#0b1511] p-6 md:p-7 shadow-sm"
                >
                  <h3 className="font-semibold text-lg mb-2">When refunds apply</h3>
                  <ul className="list-disc pl-5 text-sm text-[#334155] space-y-2">
                    <li>Corrupted, inaccessible, or wrong file delivered after a verified purchase.</li>
                    <li>Accidental duplicate purchase on the same account or order flow.</li>
                    <li>Material mismatch between the dataset description and the actual file delivered.</li>
                  </ul>
                  <p className="text-sm text-[#334155] mt-3">
                    Not eligible: change of mind, campaign performance, or use against our{" "}
                    <a href="/terms" className="text-teal-400 underline">
                      Terms
                    </a>
                    .
                  </p>
                </motion.div>

                <motion.div
                  {...fadeUp(0.06)}
                  className="rounded-2xl border border-[color:var(--card-border)] bg-white text-[#0b1511] p-6 md:p-7 shadow-sm"
                >
                  <h3 className="font-semibold text-lg mb-2">What happens after you submit</h3>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {[
                      ["Review (≤48h)", "We verify your order & check the file/package."],
                      ["Resolution", "Replacement download, credit, or refund."],
                      ["Payout", "If refund is approved, it’s processed in 5–7 business days."],
                    ].map(([title, body]) => (
                      <div
                        key={title}
                        className="rounded-xl border border-[color:var(--card-border)] bg-white text-[#0b1511] p-4 shadow-[0_10px_24px_rgba(0,0,0,0.04)]"
                      >
                        <div className="font-medium">{title}</div>
                        <p className="text-sm text-[#475569] mt-1">{body}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  {...fadeUp(0.08)}
                  className="rounded-2xl border border-[color:var(--card-border)] bg-white text-[#0b1511] p-6 md:p-7 shadow-sm"
                >
                  <h3 className="font-semibold text-lg mb-2">Need urgent help?</h3>
                  <p className="text-sm text-[#334155]">
                    You can also message us on{" "}
                    <a
                      href="https://wa.me/+601112907182?text=Hi, I'm looking for leads. Are you available?"
                      target="_blank"
                      rel="noreferrer"
                      className="text-teal-400 underline"
                    >
                      WhatsApp
                    </a>{" "}
                    or email{" "}
                    <a href="mailto:refund@pixelleads.store" className="text-teal-400 underline">
                      refund@pixelleads.store
                    </a>
                    .
                  </p>
                </motion.div>
              </div>

              {/* right side: form */}
              <motion.div
                {...fadeUp(0.05)}
                className="rounded-2xl border border-[color:var(--card-border)] bg-white text-[#0b1511]
                           p-6 md:p-7 relative overflow-hidden shadow-sm"
              >
                <h3 className="font-semibold text-lg mb-1">Submit a Refund Request</h3>
                <p className="text-sm text-[#334155] mb-4">
                  Fill in the details below. We reply by email. All fields are required.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <label className="sr-only">
                    Company
                    <input
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="hidden"
                    />
                  </label>

                  <div>
                    <label className="block text-sm mb-1 font-medium">Full Name</label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g., Aisyah Rahman"
                      className="w-full rounded-xl bg-white border border-[color:var(--divider)] px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-400/60"
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-1 font-medium">Email Address</label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full rounded-xl bg-white border border-[color:var(--divider)] px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-400/60"
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-1 font-medium">Order ID</label>
                    <input
                      required
                      type="text"
                      value={form.orderId}
                      onChange={(e) => setForm({ ...form, orderId: e.target.value })}
                      placeholder="e.g., PLD-92731"
                      className="w-full rounded-xl bg-white border border-[color:var(--divider)] px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[color:var(--brand-primary)]/60"
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-1 font-medium">Reason for Refund</label>
                    <textarea
                      required
                      rows={6}
                      value={form.reason}
                      onChange={(e) => setForm({ ...form, reason: e.target.value })}
                      placeholder="Describe the issue clearly (e.g., corrupted file, duplicate purchase, mismatch with description)."
                      className="w-full rounded-xl bg-white border border-[color:var(--divider)] px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[color:var(--brand-primary)]/60"
                    />
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="submit"
                      disabled={status.state === "loading"}
                      className="inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold bg-[color:var(--brand-primary)] text-white hover:bg-[color:var(--brand-primary-hover)] active:translate-y-[1px] transition"
                    >
                      {status.state === "loading" ? "Sending..." : "Submit Refund Request"}
                    </button>

                    <a
                      href={`mailto:refund@pixelleads.store?subject=Refund%20Request%20-%20${encodeURIComponent(
                        form.orderId || "Order ID"
                      )}&body=${encodeURIComponent(
                        `Name: ${form.name}\nEmail: ${form.email}\nOrder ID: ${form.orderId}\n\nReason:\n${form.reason}`
                      )}`}
                      className="text-sm underline text-teal-400 hover:text-teal-300"
                    >
                      or email us directly
                    </a>
                  </div>

                  {status.state === "success" && (
                    <p className="flex items-center gap-2 text-sm text-teal-600">
                      <span>✓</span>
                      <span>{status.message}</span>
                    </p>
                  )}
                  {status.state === "error" && (
                    <p className="flex items-center gap-2 text-sm text-red-500">
                      <span>!</span>
                      <span>{status.message}</span>
                    </p>
                  )}
                </form>

                <p className="text-xs text-[#334155] mt-5">
                  Submitting this form emails our refund desk at <b>refund@pixelleads.store</b>. We never share your
                  details with third parties.
                </p>
              </motion.div>
            </div>
          </section>

          <div className="h-10 md:h-0" />
        </div>
      </div>

      <Footer />
    </main>
  );
}

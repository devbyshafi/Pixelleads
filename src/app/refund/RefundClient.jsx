"use client";

import { useState } from "react";
import Link from "next/link";

export default function RefundPage() {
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

    if (!form.name.trim() || !form.email.trim() || !form.orderId.trim() || !form.reason.trim()) {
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

      if (!res.ok || data?.ok !== true) {
        setStatus({
          state: "error",
          message:
            data?.error ||
            "We couldn’t confirm delivery. Please email refund@pixelleads.store.",
        });
        return;
      }

      setStatus({
        state: "success",
        message:
          "Request received. We’ll follow up by email." + (data.reference ? " Reference " + data.reference + "." : ""),
      });
      setForm({ name: "", email: "", orderId: "", reason: "", company: "" });
    } catch {
      setStatus({
        state: "error",
        message:
          "Network error. Please check your connection or email refund@pixelleads.store",
      });
    }
  }

  return (
    <div className="pl-page max-w-7xl">
      <h1>Refund Policy</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-[color:var(--pl-quiet)]">
        Downloaded datasets can’t be returned. If there’s a technical problem, duplicate order or a mismatch with the listing, request a review for a replacement or refund.
      </p>
      <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <section className="pl-panel">
            <h2 className="mb-4 text-xl font-bold">When refunds apply</h2>
            <ul className="list-disc space-y-2 pl-5 text-[color:var(--pl-quiet)]">
              <li>You received a corrupted, inaccessible or incorrect file after a verified purchase.</li>
              <li>You made an accidental duplicate purchase on the same account or during checkout.</li>
              <li>The delivered file differs materially from the dataset description.</li>
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-[color:var(--pl-quiet)]">
              Refunds exclude changes of mind, campaign performance and use against our <Link href="/terms" className="pl-link">Terms</Link>.
            </p>
          </section>
          <section className="pl-panel">
            <h2 className="mb-4 text-xl font-bold">What happens next</h2>
            <ol className="space-y-4">
              {[
                ["Review", "We check your order and file within 48 hours."],
                ["Resolution", "We review options for a replacement download, credit or refund."],
                ["Payout", "We process approved refunds in 5–7 business days."],
              ].map(([title, body], index) => (
                <li key={title} className="flex gap-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[color:var(--pl-tint)] font-semibold text-[color:var(--pl-accent)]">{index + 1}</span>
                  <div><strong>{title}</strong><p className="mt-1 text-sm text-[color:var(--pl-quiet)]">{body}</p></div>
                </li>
              ))}
            </ol>
          </section>
          <p className="leading-relaxed text-[color:var(--pl-quiet)]">
            Need urgent help? Message us on <a href="https://wa.me/17794296171" target="_blank" rel="noreferrer" className="pl-link">WhatsApp</a> or email <a href="mailto:refund@pixelleads.store" className="pl-link">refund@pixelleads.store</a>.
          </p>
        </div>
        <section className="pl-panel min-w-0">
          <h2 className="mb-2 text-xl font-bold">Submit a Refund Request</h2>
          <p className="mb-5 text-sm text-[color:var(--pl-quiet)]">We reply by email. All fields are required.</p>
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
              <label className="pl-label" htmlFor="refund-name">Full Name</label>
              <input id="refund-name" name="name" autoComplete="name"
                required
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., Aisyah Rahman"
                className="pl-input"
              />
            </div>

            <div>
              <label className="pl-label" htmlFor="refund-email">Email Address</label>
              <input id="refund-email" name="email" autoComplete="email"
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@company.com"
                className="pl-input"
              />
            </div>

            <div>
              <label className="pl-label" htmlFor="refund-orderId">Order ID</label>
              <input id="refund-orderId" name="orderId" aria-describedby="refund-order-help"
                required
                type="text"
                value={form.orderId}
                onChange={(e) => setForm({ ...form, orderId: e.target.value })}
                placeholder="Order reference"
                className="pl-input"
              />
              <p id="refund-order-help" className="mt-2 text-sm text-[color:var(--pl-quiet)]">Copy the reference from your saved order status page or <Link className="pl-link" href="/account/orders">account orders</Link>.</p>
            </div>

            <div>
              <label className="pl-label" htmlFor="refund-reason">Reason for Refund</label>
              <textarea id="refund-reason" name="reason"
                required
                rows={6}
                value={form.reason}
                onChange={(e) => setForm({ ...form, reason: e.target.value })}
                placeholder="Describe the issue clearly (e.g., corrupted file, duplicate purchase, mismatch with description)."
                className="pl-input"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={status.state === "loading"}
                className="btn btn-primary"
              >
                {status.state === "loading" ? "Sending..." : "Submit Refund Request"}
              </button>

              <a
                href={`mailto:refund@pixelleads.store?subject=Refund%20Request%20-%20${encodeURIComponent(
                  form.orderId || "Order ID"
                )}&body=${encodeURIComponent(
                  `Name: ${form.name}\nEmail: ${form.email}\nOrder ID: ${form.orderId}\n\nReason:\n${form.reason}`
                )}`}
                className="pl-link text-sm"
              >
                or email us directly
              </a>
            </div>

            {status.state === "success" && (
              <p role="status" className="flex items-center gap-2 text-sm text-[color:var(--pl-accent)]">
                <span>✓</span>
                <span>{status.message}</span>
              </p>
            )}
            {status.state === "error" && (
              <p role="alert" className="flex items-center gap-2 text-sm text-[color:var(--pl-error)] [overflow-wrap:anywhere]">
                <span>!</span>
                <span>{status.message}</span>
              </p>
            )}
          </form>
          <p className="mt-5 text-sm text-[color:var(--pl-quiet)]">
            This request goes to the team at <strong>refund@pixelleads.store</strong>. We never share your details with third parties.
          </p>
        </section>
      </div>
    </div>
  );
}

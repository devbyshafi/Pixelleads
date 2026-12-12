"use client";

import WalletCode from "./WalletCode";
import Link from "next/link";
import { useEffect, useRef, useMemo, useState } from "react";
import {
  FiAlertTriangle,
  FiArrowLeft,
  FiChevronDown,
  FiCheckCircle,
  FiUpload,
  FiSend,
  FiShield,
} from "react-icons/fi";
import { datasetOffer } from "@/lib/dataset-pricing";
import CheckoutSteps from "./CheckoutSteps";
import { clearPurchasedItems } from "./CartControls";

const FORMATS = ["CSV", "XLSX", "Google Sheet", "CRM import", "Other"];

function methodKey(method) {
  return `${method?.coin || ""}-${method?.network || ""}`.toUpperCase();
}

function formatMoney(amount, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount || 0);
}

// Keep only a random attempt ID in this tab. A lost response can be retried
// after a reload without saving the buyer's details or screenshot.
function checkoutAttempt(scope, current) {
  if (current?.scope === scope) return current;
  let key;
  try {
    key = sessionStorage.getItem(scope);
  } catch {
    // Private browsing can disable storage. The ref still covers in-page retries.
  }
  if (!key) {
    key = crypto.randomUUID();
    try {
      sessionStorage.setItem(scope, key);
    } catch {
      // Keep the in-memory key.
    }
  }
  return { scope, key };
}

export default function CryptoPaymentClient({ dataset = null, selectedRecords = 0, methods = [], mode = "dataset", cart = null, quote = null, expiresAt }) {
  const isCustom = mode === "custom";
  const [now, setNow] = useState(null);
  const quoteDeadline = quote?.expiresAt ? Date.parse(quote.expiresAt) : Infinity;
  const deadline = Math.min(expiresAt, quoteDeadline);
  const expired = now !== null && now >= deadline;
  const minutes = now === null ? null : Math.max(1, Math.ceil((deadline - now) / 60000));
  useEffect(() => {
    let timer;
    function checkTime() {
      const current = Date.now();
      setNow(current);
      if (current < deadline) timer = setTimeout(checkTime, Math.min(deadline - current, 30000));
    }
    function onVisible() {
      clearTimeout(timer);
      checkTime();
    }
    checkTime();
    document.addEventListener("visibilitychange", onVisible);
    return () => { clearTimeout(timer); document.removeEventListener("visibilitychange", onVisible); };
  }, [deadline]);
  const [selectedMethodId, setSelectedMethodId] = useState(methods[0]?.id || "");
  const [backupDrawerOpen, setBackupDrawerOpen] = useState(false);
  const [form, setForm] = useState({
    contactName: quote?.customOrderRequest.contactName || "",
    contactEmail: quote?.customOrderRequest.contactEmail || "",
    company: "",
    requirements: quote ? [quote.summary, quote.customOrderRequest.brief].filter(Boolean).join("\n") : "",
    targetRegion: "",
    targetIndustry: "",
    desiredFormat: FORMATS.includes(quote?.customOrderRequest.desiredFormat) ? quote.customOrderRequest.desiredFormat : "CSV",
    extraNotes: "",
    transactionHash: "",
    amount: quote ? String(quote.amount) : "",
  });
  const [proofFile, setProofFile] = useState(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const submitting = useRef(false);
  const attempt = useRef(null);

  const selectedMethod = methods.find((method) => method.id === selectedMethodId) || methods[0] || null;
  const datasetAmount = useMemo(() => {
    if (!dataset) return 0;
    return datasetOffer(dataset).options.find((option) => option.records === selectedRecords)?.amount || 0;
  }, [dataset, selectedRecords]);
  const amount = cart?.total ?? quote?.amount ?? (isCustom ? Number.parseFloat(String(form.amount || "0")) || 0 : datasetAmount);
  const currency = cart?.currency || quote?.currency || dataset?.price?.currency || "USD";
  const cartPayload = cart && JSON.stringify(cart.lines.map(({ slug, records }) => ({ slug, records })));
  const paymentGroups = useMemo(() => {
    const groups = new Map();
    methods.forEach((method) => {
      const key = methodKey(method);
      const existing = groups.get(key) || {
        key,
        primary: method,
        methods: [],
      };
      existing.methods.push(method);
      existing.primary = existing.methods[0];
      groups.set(key, existing);
    });
    return Array.from(groups.values());
  }, [methods]);
  const selectedGroup = paymentGroups.find((group) => group.methods.some((method) => method.id === selectedMethod?.id)) || paymentGroups[0] || null;
  const backupNumber = selectedGroup?.methods.findIndex((method) => method.id === selectedMethod.id) || 0;

  function setField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function submitProof(event) {
    event.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    setPending(true);
    setError("");

    const payload = new FormData();
    payload.set("orderKind", isCustom ? "CUSTOM_DATABASE" : cart ? "CART" : "DATASET");
    if (cart) payload.set("cart", cartPayload);
    if (quote) payload.set("quoteId", quote.id);
    payload.set("cryptoMethodId", selectedMethod?.id || "");
    payload.set("methodVersion", selectedMethod?.version || "");
    payload.set("contactName", form.contactName);
    payload.set("contactEmail", form.contactEmail);
    payload.set("company", form.company);
    payload.set("requirements", form.requirements);
    payload.set("targetRegion", form.targetRegion);
    payload.set("targetIndustry", form.targetIndustry);
    payload.set("desiredFormat", form.desiredFormat);
    payload.set("extraNotes", form.extraNotes);
    payload.set("transactionHash", form.transactionHash);
    payload.set("amount", String(amount));
    payload.set("currency", currency);
    if (dataset?.slug) payload.set("slug", dataset.slug);
    if (selectedRecords) payload.set("records", String(selectedRecords));
    if (proofFile) payload.set("proofFile", proofFile);

    try {
      const scope = "pixelleads:checkout:" + (cart ? "cart:" + cartPayload
        : quote ? "quote:" + quote.id : isCustom ? "custom" : "dataset:" + dataset.slug + ":" + selectedRecords);
      const checkout = checkoutAttempt(scope, attempt.current);
      attempt.current = checkout;
      const response = await fetch("/api/payments/manual-order", {
        method: "POST",
        headers: { "Idempotency-Key": checkout.key },
        body: payload,
      });
      const data = await response.json();
      if (!response.ok || !data.ok || !data.statusUrl) {
        setError(data.error || "Could not confirm your order. Retry with the same proof.");
        submitting.current = false;
        setPending(false);
        return;
      }
      if (cart) clearPurchasedItems(cart.lines);
      window.location.replace(data.statusUrl);
      try {
        sessionStorage.removeItem(scope);
      } catch {
        // Storage is optional.
      }
    } catch {
      setError("We couldn’t confirm your order. Check your connection and submit the same proof again. You don’t need to send another payment.");
      submitting.current = false;
      setPending(false);
    }
  }

  const fields = (name) => ({
    name,
    value: form[name],
    onChange: (event) => setField(name, event.target.value),
    className: "pl-input",
  });
  const summary = cart ? cart.lines.length + (cart.lines.length === 1 ? " dataset" : " datasets") : quote?.summary || (isCustom ? "Custom dataset" : dataset.title + " · " + selectedRecords.toLocaleString("en-US") + " records");
  const total = isCustom && !amount ? "Enter quote" : formatMoney(amount, currency) + " " + currency;

  function switchWallet(method) {
    if (method.id !== selectedMethodId) {
      setError("");
      setSelectedMethodId(method.id);
    }
    setBackupDrawerOpen(false);
  }

  return (
    <div className="pl-page max-w-7xl">
      <Link href={cart ? "/cart" : quote ? "/account/quotes/" + quote.id : isCustom ? "/custom-orders" : `/checkout?slug=${encodeURIComponent(dataset.slug)}&records=${selectedRecords}`} className="inline-flex min-h-11 items-center gap-2 font-bold text-[color:var(--pl-accent)]">
        <FiArrowLeft aria-hidden="true" /> Back
      </Link>
      <h1>Crypto payment</h1>
      <p className="mt-2 font-semibold text-[color:var(--pl-quiet)]">{summary}</p>
      {quote?.expiresAt && <p className="mt-2 text-sm text-[color:var(--pl-quiet)]">
        Quote valid until {new Intl.DateTimeFormat("en-GB", {
          day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "UTC",
        }).format(new Date(quote.expiresAt))} UTC
      </p>}
      {cart && <ul className="mt-3 divide-y divide-[color:var(--pl-line)] text-sm">
        {cart.lines.map((line) => <li key={line.slug} className="flex flex-wrap justify-between gap-2 py-2">
          <span>{line.title} · {line.records.toLocaleString("en-US")} records</span>
          <strong>{formatMoney(line.amount, cart.currency)}</strong>
        </li>)}
      </ul>}
      {!!methods.length && <CheckoutSteps step={proofFile ? 2 : 1} />}
      {!methods.length ? (
        <div className="pl-panel mt-6 max-w-2xl" role="status">
          {(!isCustom || quote) && <p className="mb-3 text-sm">Total due <strong>{total}</strong></p>}
          <h2 className="text-xl font-bold">Crypto payment is currently unavailable</h2>
          <p className="mt-2"><Link href="/contact" className="pl-link">Contact support</Link> for help with this order.</p>
        </div>
      ) : (
        <form onSubmit={submitProof} aria-busy={pending} className="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)]">
          <fieldset className="pl-panel min-w-0" disabled={pending} aria-labelledby="wallet-heading">
            <h2 id="wallet-heading" className="text-xl font-bold tracking-tight">Choose a payment method</h2>
            <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(100%,5.25rem),1fr))] gap-2">
              {paymentGroups.map(({ key, primary }) => {
                const active = selectedGroup.key === key;
                return (
                  <button key={key} type="button" aria-pressed={active} aria-label={primary.label + " · " + primary.coin + " / " + primary.network}
                    onClick={() => switchWallet(active ? selectedMethod : primary)}
                    className="min-h-16 rounded-xl border border-[color:var(--pl-line)] px-1.5 py-2 text-sm hover:border-[color:var(--pl-accent)] aria-pressed:border-[color:var(--pl-accent)] aria-pressed:bg-[color:var(--pl-tint)] aria-pressed:text-[color:var(--pl-accent)] motion-safe:transition-colors">
                    <span className="flex items-center justify-center gap-1 font-extrabold">{active && <FiCheckCircle aria-hidden="true" />}{primary.coin}</span>
                    <span className="block text-xs">{primary.network}</span>
                  </button>
                );
              })}
            </div>
            {isCustom && !quote && <label className="mt-4 block">
              <span className="pl-label">Amount from your confirmed quote (USD)</span>
              <input {...fields("amount")} required type="number" inputMode="decimal" min="1" step="0.01" placeholder="Amount paid in USD" />
            </label>}
            {selectedGroup.methods.length > 1 && <>
              <button type="button" className="pl-link mt-1 inline-flex min-h-11 items-center gap-2 text-sm" aria-expanded={backupDrawerOpen} onClick={() => setBackupDrawerOpen(!backupDrawerOpen)}>
                Backup QR options <FiChevronDown className={backupDrawerOpen ? "rotate-180" : ""} aria-hidden="true" />
              </button>
              {backupDrawerOpen && <div className="grid gap-2">
                {selectedGroup.methods.map((method, i) => (
                  <button type="button" key={method.id} aria-pressed={selectedMethod.id === method.id} onClick={() => { setSelectedMethodId(method.id); setError(""); }}
                    className="min-h-11 rounded-xl border border-[color:var(--pl-line)] px-3 py-2 text-left text-sm font-semibold aria-pressed:border-[color:var(--pl-accent)] aria-pressed:bg-[color:var(--pl-tint)]">
                    {method.label} · {i ? "Backup " + i : "Primary"}
                  </button>
                ))}
              </div>}
            </>}
            <div className="my-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[color:var(--pl-tint)] p-4" aria-live="polite" aria-atomic="true">
              <div>
                <strong className="block text-base">{selectedMethod.coin} / {selectedMethod.network}</strong>
                <span className="text-sm text-[color:var(--pl-quiet)]">{selectedMethod.label}{backupNumber > 0 && " · Backup " + backupNumber}</span>
              </div>
              <div>
                <span className="block text-xs text-[color:var(--pl-quiet)]">Total due</span>
                <strong className="text-lg tabular-nums">{total}</strong>
              </div>
            </div>
            {expired ? <div className="my-4 rounded-xl border border-[color:var(--pl-line)] p-4 text-sm" role="alert">
              <strong>{now >= quoteDeadline ? "Quote expired" : "Payment instructions expired"}</strong>
              <p className="mt-2">If you already paid, keep your proof and do not pay again. {now >= quoteDeadline ?
                <Link className="pl-link" href="/contact">Contact support</Link> : "You can still submit your proof below."}</p>
              {now < quoteDeadline && <button className="pl-link mt-3" type="button" onClick={() => window.location.reload()}>Refresh before paying</button>}
            </div> : <>
              <p className="mb-3 text-center text-xs text-[color:var(--pl-quiet)]">{minutes ? "Refresh instructions in " + minutes + " min" : "Checking payment details…"}</p>
              <WalletCode method={selectedMethod}>
              <div className="mt-2 flex gap-2 text-sm leading-relaxed">
                <FiAlertTriangle className="mt-1 shrink-0" aria-hidden="true" />
                <p>Send only <strong>{selectedMethod.coin}</strong> on <strong>{selectedMethod.network}</strong>. Scan or import the QR, then enter the equivalent amount in your wallet. Check the destination and network before confirming.</p>
              </div>
              {selectedMethod.instructions && <p className="mt-3 whitespace-pre-line text-sm text-[color:var(--pl-quiet)]">{selectedMethod.instructions}</p>}
              </WalletCode>
            </>}
          </fieldset>

          <fieldset className="pl-panel min-w-0 space-y-4" disabled={pending} aria-labelledby="payment-details">
            <h2 id="payment-details" className="text-xl font-bold tracking-tight">Order details and proof</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label><span className="pl-label">Full name</span><input {...fields("contactName")} autoComplete="name" minLength={2} required placeholder="Full name" /></label>
              <label><span className="pl-label">Email</span><input {...fields("contactEmail")} autoComplete="email" required type="email" placeholder="Email" /></label>
            </div>
            <label className="block">
              <span className="pl-label">{quote ? "Approved requirements" : "Dataset requirements"}</span>
              <textarea {...fields("requirements")} readOnly={Boolean(quote)} minLength={10} rows={3} required placeholder="Database requirements, such as audience, columns and region" />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label><span className="pl-label">File format</span><select {...fields("desiredFormat")}>
                {FORMATS.map((format) => <option key={format}>{format}</option>)}
              </select></label>
              <label><span className="pl-label">Transaction hash (optional)</span><input {...fields("transactionHash")} placeholder="Transaction hash optional" /></label>
            </div>
            <details className="border-y border-[color:var(--pl-line)] py-1">
              <summary className="cursor-pointer py-3 text-sm font-bold text-[color:var(--pl-accent)]">Company, audience and notes (optional)</summary>
              <div className="mb-3 grid gap-3 sm:grid-cols-2">
                <label><span className="pl-label">Company</span><input {...fields("company")} autoComplete="organization" placeholder="Company optional" /></label>
                <label><span className="pl-label">Target region</span><input {...fields("targetRegion")} placeholder="Target region/country" /></label>
                <label><span className="pl-label">Industry</span><input {...fields("targetIndustry")} placeholder="Industry/category" /></label>
                <label><span className="pl-label">Extra notes</span><textarea {...fields("extraNotes")} rows={2} placeholder="Extra notes optional" /></label>
              </div>
            </details>
            <div>
              <label htmlFor="payment-proof" className="pl-label">Payment screenshot</label>
              <div className="relative flex cursor-pointer items-center gap-3 overflow-hidden rounded-xl border border-dashed border-[color:var(--pl-accent)] bg-[color:var(--pl-tint)] p-4 text-sm focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[color:var(--pl-accent)]">
                {proofFile ? <FiCheckCircle className="shrink-0 text-lg" aria-hidden="true" /> : <FiUpload className="shrink-0 text-lg" aria-hidden="true" />}
                <span className="min-w-0" aria-live="polite">
                  <strong>{proofFile ? "Selected · " + proofFile.name : "Choose screenshot"}</strong>
                  <span className="mt-1 block text-xs" id="proof-help">{proofFile ? "Choose a different file" : "PNG, JPG or WEBP up to 8 MB"}</span>
                </span>
                <input id="payment-proof" type="file" accept="image/png,image/jpeg,image/webp" required aria-describedby="proof-help" className="absolute inset-0 h-full w-full cursor-pointer opacity-0" onChange={(event) => {
                  const file = event.target.files?.[0];
                  const tooLarge = file && file.size > 8 * 1024 * 1024;
                  if (tooLarge) event.target.value = "";
                  setProofFile(tooLarge ? null : file || null);
                  setError(tooLarge ? "Choose a screenshot up to 8 MB." : "");
                }} />
              </div>
            </div>
            <div className="flex gap-2 text-sm leading-relaxed text-[color:var(--pl-quiet)]">
              <FiShield className="mt-1 shrink-0" aria-hidden="true" />
              <p>We review your payment manually before delivery. Save the order status page after submitting your proof.</p>
            </div>
            {error && <p role="alert" className="pl-error">{error} <Link href="/contact" className="pl-link">Contact support</Link></p>}
            <button type="submit" disabled={pending} className="btn btn-primary min-h-12 w-full gap-2">
              {pending ? "Submitting proof…" : "Submit payment proof"} <FiSend aria-hidden="true" />
            </button>
          </fieldset>
        </form>
      )}
    </div>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FiArrowRight, FiShoppingCart, FiTrash2, FiShield } from "react-icons/fi";
import { useCart, updateCart } from "../components/CartControls";
import { formatDatasetPrice } from "@/lib/dataset-pricing";
import CheckoutSteps from "../components/CheckoutSteps";

export default function Cart() {
  const items = useCart();
  const [result, setResult] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const current = items === result?.items && attempt === result?.attempt ? result : null;
  // Retain the active select (and keyboard focus) while a quantity is repriced.
  const reusable = items?.length && !current && items.every(({ slug }) =>
    result?.quote?.lines.some((line) => line.slug === slug));
  const lines = current?.quote?.lines || (reusable && items.map(({ slug, records }) => {
    const previous = result.quote.lines.find((line) => line.slug === slug);
    return { ...previous, records: records || previous.records, updating: !!records && records !== previous.records };
  }));
  const quote = current?.quote;
  useEffect(() => {
    if (!items?.length) return;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    let ignore = false;
    async function fetchCart() {
      try {
        const response = await fetch("/api/checkout/cart", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ items }), signal: controller.signal,
        });
        if (!response.ok) throw new Error();
        const quote = await response.json();
        if (!ignore) setResult({ items, attempt, quote });
      } catch {
        if (!ignore) setResult({ items, attempt, error: "We couldn’t check current prices. Your cart is still saved." });
      } finally { clearTimeout(timer); }
    }
    fetchCart();
    return () => { ignore = true; controller.abort(); clearTimeout(timer); };
  }, [items, attempt]);

  const selected = quote?.lines.map(({ slug, records }) => ({ slug, records }));
  const checkout = selected && "/checkout/crypto?cart=" + encodeURIComponent(JSON.stringify(selected));
  const remove = (slug) => updateCart((current) => current.filter((line) => line.slug !== slug));
  const change = (slug, records) => updateCart((current) => current.map((line) => line.slug === slug ? { slug, records } : line));

  return (
    <div className="pl-page max-w-6xl">
      <h1>Your cart</h1>
      {!items || (items.length > 0 && !current && !lines) ? <p className="mt-6" role="status">Checking availability and prices…</p>
        : !items.length ? <section className="pl-panel mt-6 text-center">
          <FiShoppingCart aria-hidden="true" className="mx-auto mb-4 text-3xl text-[color:var(--pl-accent)]" />
          <h2 className="text-xl font-bold">Your cart is empty</h2>
          <p className="mt-2 text-[color:var(--pl-quiet)]">Add datasets to review quantities and pay for them together.</p>
          <Link className="btn btn-primary mt-5 gap-2" href="/datasets">Browse datasets <FiArrowRight /></Link>
        </section> : current?.error ? <section className="pl-panel mt-6">
          <p role="alert">{current.error}</p>
          <button className="pl-link mt-3" onClick={() => setAttempt(attempt + 1)}>Retry</button>
        </section> : <>
          <CheckoutSteps step={0} />
          <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.9fr)_minmax(17rem,1fr)]">
            <section className="pl-panel">
              <h2 className="mb-2 text-xl font-bold">{items.length} {items.length === 1 ? "dataset" : "datasets"}</h2>
              {lines.map((line) => (
                <article className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3 border-b border-[color:var(--pl-line)] py-5 md:grid-cols-[minmax(0,1fr)_11.5rem_6.5rem] md:items-center" key={line.slug}>
                  <div className="col-span-2 flex items-start justify-between gap-3 md:col-span-1 md:block">
                    <h3 className="text-lg font-bold">{line.options.length ? <Link href={"/datasets/" + encodeURIComponent(line.slug) + "?records=" + line.records} className="hover:underline">{line.title}</Link> : line.title}</h3>
                    <button className="inline-flex min-h-10 shrink-0 items-center gap-1.5 text-sm font-semibold text-[color:var(--pl-accent)] hover:underline"
                      aria-label={"Remove " + line.title} onClick={() => remove(line.slug)}><FiTrash2 aria-hidden="true" /> Remove</button>
                  </div>
                  {line.options.length > 0 && <label className="min-w-0">
                    <span className="pl-label">Order quantity</span>
                    <select aria-label={"Quantity for " + line.title} className="pl-input" value={line.records}
                      onChange={(event) => change(line.slug, Number(event.target.value))}>
                      {line.unavailable && <option value={line.records} disabled>Choose a tier</option>}
                      {line.options.map((option) => <option key={option.records} value={option.records}>{option.records.toLocaleString("en-US")} records</option>)}
                    </select>
                  </label>}
                  {line.updating ? <span className="text-right text-sm">Updating…</span> :
                    line.unavailable ? <p className="pl-error">{line.options.length ? "Quantity unavailable" : "Unavailable"}</p> :
                      <strong className="py-2 text-right text-lg tabular-nums">{formatDatasetPrice(line.amount, line.currency)}</strong>}
                </article>
              ))}
              <Link className="pl-link mt-3 inline-flex min-h-11 items-center" href="/datasets">Add more datasets</Link>
            </section>
            <aside className="pl-panel lg:sticky lg:top-24">
              <h2 className="mb-4 text-xl font-bold">Order summary</h2>
              {!quote ? <p role="status">Updating total…</p> : quote.total ? <>
                <p className="flex flex-wrap items-center justify-between gap-3 border-b border-[color:var(--pl-line)] pb-4 text-sm text-[color:var(--pl-quiet)]">
                  <span>Records</span><span>{lines.reduce((count, line) => count + line.records, 0).toLocaleString("en-US")}</span>
                </p>
                <p className="mt-4 flex flex-wrap items-center justify-between gap-3 text-lg font-bold" role="status">
                  <span>Total</span><span>{formatDatasetPrice(quote.total, quote.currency)} {quote.currency}</span>
                </p>
                <Link className="btn btn-primary mt-5 w-full gap-2 text-center" href={checkout} prefetch={false}>Continue to crypto payment <FiArrowRight aria-hidden="true" /></Link>
                <p className="mt-4 flex gap-2 text-sm leading-relaxed text-[color:var(--pl-quiet)]">
                  <FiShield className="mt-1 shrink-0" aria-hidden="true" />
                  One payment covers your order. Each dataset has a separate download after delivery.
                </p>
              </> : <p className="pl-error mt-4" role="alert">Choose an available quantity for each dataset. Remove any unavailable listings or items priced in a different currency.</p>}
            </aside>
          </div>
        </>}
    </div>
  );
}

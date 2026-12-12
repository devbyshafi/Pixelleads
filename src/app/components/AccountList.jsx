"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function AccountList({ resource, children }) {
  const [result, setResult] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const orders = resource === "orders";

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/account/" + resource, { signal: controller.signal, cache: "no-store" })
      .then(async (response) => {
        const payload = await response.json();
        if (!response.ok || !payload.ok || !Array.isArray(payload[resource])) throw new Error();
        if (!controller.signal.aborted) setResult({ items: payload[resource] });
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ error: true });
      });
    return () => controller.abort();
  }, [resource, attempt]);

  if (!result) return <p role="status" className="pl-panel text-[color:var(--pl-quiet)]">Loading {resource}…</p>;
  if (result.error) {
    return (
      <div className="pl-panel">
        <p className="pl-error" role="alert">We couldn’t load your {resource}.</p>
        <button type="button" className="pl-link min-h-11" onClick={() => { setResult(null); setAttempt(attempt + 1); }}>Try again</button>
      </div>
    );
  }
  if (!result.items.length) {
    return (
      <div className="pl-panel">
        <h2 className="text-xl font-bold" role="status">{orders ? "No orders yet" : "No downloads yet"}</h2>
        <p className="mb-5 mt-2 text-[color:var(--pl-quiet)]">
          {orders ? "Browse the catalog and preview a sample before you order." : "Check your order status for pending deliveries, or contact us if a link has expired."}
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <Link href={orders ? "/datasets" : "/account/orders"} className="btn btn-primary">{orders ? "Browse datasets" : "View orders"}</Link>
          <Link href={orders ? "/custom-orders" : "/contact"} className="pl-link">{orders ? "Request a custom dataset" : "Contact support"}</Link>
        </div>
      </div>
    );
  }
  return <div className="space-y-4">{result.items.map(children)}</div>;
}

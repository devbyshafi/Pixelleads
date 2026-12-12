"use client";

import { useState } from "react";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

const PRICE_TIERS = {
  daily: {
    starter: [
      { label: "1,000 Records", price: 5, service: "Standard Sync" },
      { label: "5,000 Records", price: 15, service: "Growth Stream" },
      { label: "10,000 Records", price: 25, service: "Bulk Stream" },
    ],
    professional: [
      { label: "25,000 Records", price: 45, service: "Priority Pipeline" },
      { label: "50,000 Records", price: 80, service: "High-Volume Sync" },
      { label: "100,000 Records", price: 140, service: "Enterprise Flow" },
    ]
  },
  monthly: {
    starter: [
      { label: "10,000 Records", price: 40, service: "Standard Batch" },
      { label: "50,000 Records", price: 150, service: "Growth Batch" },
      { label: "100,000 Records", price: 250, service: "Bulk Batch" },
    ],
    professional: [
      { label: "250,000 Records", price: 500, service: "Priority Pipeline" },
      { label: "500,000 Records", price: 800, service: "High-Volume Pipeline" },
      { label: "1M Records", price: 1400, service: "Global Catalog" },
    ]
  },
  yearly: {
    starter: [
      { label: "100,000 Records", price: 350, service: "Annual Standard" },
      { label: "500,000 Records", price: 1200, service: "Annual Growth" },
      { label: "1M Records", price: 2000, service: "Annual Bulk" },
    ],
    professional: [
      { label: "2.5M Records", price: 4500, service: "Infrastructure Flow" },
      { label: "5M Records", price: 7500, service: "Data Lake Flow" },
      { label: "10M Records", price: 12000, service: "Global Master Flow" },
    ]
  },
};

const periods = ["daily", "monthly", "yearly"];

export default function PricingPage() {
  const [frequency, setFrequency] = useState("monthly");

  return (
    <div className="pl-page max-w-7xl">
      <h1>Scheduled dataset quotes</h1>
      <p className="mt-3 max-w-2xl text-[color:var(--pl-quiet)]">
        Each quantity and price covers one delivery period. We’ll confirm the scope, delivery date and final price before you pay.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-b border-[color:var(--pl-line)] pb-5">
        <div role="group" aria-label="Delivery schedule" className="relative grid w-full max-w-sm grid-cols-3 rounded-xl border border-[color:var(--pl-line)] bg-[color:var(--pl-paper)] p-1">
          <span aria-hidden="true" className="absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-lg bg-[color:var(--pl-button)] transition-transform duration-150"
            style={{ transform: `translateX(${periods.indexOf(frequency) * 100}%)` }} />
          {periods.map((period) => (
            <button key={period} type="button" onClick={() => setFrequency(period)} aria-pressed={frequency === period}
              className="relative min-h-11 rounded-lg text-sm font-bold capitalize aria-pressed:text-[color:var(--pl-button-text)]">
              {period}
            </button>
          ))}
        </div>
        <Link href="/datasets" className="flex min-h-11 items-center gap-2 rounded-xl bg-[color:var(--pl-tint)] px-4 text-sm font-bold text-[color:var(--pl-accent)] hover:underline">
          One-time dataset prices <FiArrowRight aria-hidden="true" />
        </Link>
      </div>
      {Object.entries(PRICE_TIERS[frequency]).map(([group, tiers]) => (
        <div key={group} className="mt-8">
          <h2 className="mb-4 text-xl font-bold capitalize">{group}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {tiers.map((tier) => (
              <article key={tier.service} className="pl-panel transition-colors hover:border-[color:var(--pl-accent)] focus-within:border-[color:var(--pl-accent)]">
                <h3 className="font-bold">{tier.label}</h3>
                <p className="mb-3 mt-2 text-sm text-[color:var(--pl-quiet)]">
                  <strong className="text-3xl tracking-tight text-[color:var(--text)]">${tier.price.toLocaleString("en-US")}</strong> / {({ daily: "day", monthly: "month", yearly: "year" })[frequency]}
                </p>
                <p className="mb-4 text-sm text-[color:var(--pl-quiet)]">{tier.service}</p>
                <Link href={{ pathname: "/custom-orders", query: { plan: tier.service, quantity: tier.label, budget: tier.price, frequency } }}
                  className="inline-flex min-h-11 items-center gap-2 font-bold text-[color:var(--pl-accent)]" aria-label={`Request a quote for ${tier.label} ${frequency}`}>
                  Request a quote <FiArrowRight />
                </Link>
              </article>
            ))}
          </div>
        </div>
      ))}
      <p className="mt-8">Need a different schedule? <Link href="/custom-orders" className="pl-link">Request a custom dataset</Link></p>
    </div>
  );
}

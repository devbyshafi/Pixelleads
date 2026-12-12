"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import AccountList from "./AccountList";

function orderLabel(order) {
  if (order.status === "REFUNDED") return "Refunded";
  if (order.reviewStatus === "REJECTED") return "Payment proof rejected";
  if (order.status === "PENDING_PAYMENT" && order.reviewStatus === "PENDING") return "Payment under review";
  return { DRAFT: "Draft", FULFILLED: "Fulfilled", PAID: "Payment verified", PROCESSING: "Preparing your order", CANCELLED: "Cancelled", PENDING_PAYMENT: "Awaiting payment" }[order.status]
    || order.status.replaceAll("_", " ").toLowerCase();
}

export default function AccountOrdersClient() {
  return (
    <AccountList resource="orders">
      {(order) => (
        <article key={order.id} className="pl-panel">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 space-y-2">
              {order.items.map((item) => (
                <div key={item.id}>
                  <h2 className="text-xl font-bold">{item.title}</h2>
                  <p className="mt-1 text-sm text-[color:var(--pl-quiet)]">
                    {item.type === "DATASET" && item.quantity.toLocaleString("en-US") + " records · "}
                    <time dateTime={order.createdAt}>{new Date(order.createdAt).toLocaleDateString(undefined, { dateStyle: "medium" })}</time>
                  </p>
                </div>
              ))}
            </div>
            <div>
              <span className="mr-2 text-sm text-[color:var(--pl-quiet)]">Total</span>
              <strong className="text-xl">{new Intl.NumberFormat("en-US", { style: "currency", currency: order.currency || "USD" }).format(order.totalAmount)}</strong>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[color:var(--pl-line)] pt-4">
            <span className="rounded-lg bg-[color:var(--pl-tint)] px-3 py-2 text-sm font-semibold">{orderLabel(order)}</span>
            <Link href={`/order/status/${order.id}`} prefetch={false} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[color:var(--pl-accent)]">
              View order status <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-2 text-xs text-[color:var(--pl-quiet)]">Order reference <span className="select-all font-mono">{order.id}</span></p>
        </article>
      )}
    </AccountList>
  );
}

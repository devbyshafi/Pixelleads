"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import PaymentDrawer from "./PaymentDrawer";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AdminActionGroup,
  AdminButton,
  AdminEmptyState,
  AdminMessage,
  AdminPanel,
  AdminPopup,
  AdminSelect,
  AdminStatusBadge,
  AdminTextarea,
  AdminToolbar,
} from "./AdminUi";

const STATUS_OPTIONS = [
  "DRAFT",
  "PENDING_PAYMENT",
  "PAID",
  "PROCESSING",
  "REFUNDED",
  "CANCELLED",
];

function workflowStatuses(order) {
  if (order.status === "FULFILLED") return ["FULFILLED", "REFUNDED"];
  if (order.status === "REFUNDED" && order.fulfilledAt) return ["REFUNDED"];
  if (order.manualPayment && order.manualPayment.reviewStatus !== "VERIFIED") {
    return STATUS_OPTIONS.filter((status) => !["PAID", "PROCESSING", "REFUNDED"].includes(status) || status === order.status);
  }
  return STATUS_OPTIONS;
}

function formatMoney(amount, currency) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency || "USD",
  }).format(amount || 0);
}

function formatDate(value) {
  return new Intl.DateTimeFormat("en-GB", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    hourCycle: "h23",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(new Date(value));
}

function pendingReview(order) {
  return order.status === "PENDING_PAYMENT" && order.manualPayment?.reviewStatus === "PENDING";
}

function customer(order) {
  return order.customer?.name || order.manualPayment?.contactName || order.customer?.email || "Guest";
}

function PreparedFile({ item, busy }) {
  const [selected, setSelected] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const optional = item.sourceReady && item.type === "DATASET";
  const input = (
    <fieldset disabled={busy} className="min-w-0 space-y-2 pt-3">
      <legend className="font-bold">{item.title}</legend>
      <label className="block">Prepared CSV or XLSX file
        <input type="file" name={"file:" + item.id} required={!optional} accept=".csv,.xlsx" className="mt-2 block w-full min-w-0"
          onChange={(event) => { setSelected(Boolean(event.currentTarget.files?.length)); setConfirmed(false); }} />
      </label>
      <label className="flex gap-2">
        <input type="checkbox" name={"records:" + item.id} value={item.quantity} checked={confirmed} onChange={(event) => setConfirmed(event.target.checked)} disabled={!selected} required={selected} />
        {item.type === "CUSTOM_DATABASE" ? "I checked the file against the agreed scope." :
          "I checked that this file contains " + item.quantity.toLocaleString("en-US") + " records."}
      </label>
    </fieldset>
  );
  return optional ? <details>
    <summary className="cursor-pointer py-2 font-semibold">{item.title} · {selected ? "Use replacement" : "Replace listed source"}</summary>
    {input}
  </details> : input;
}

function EthereumTransfer({ orderId }) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);
  const inspection = result?.attempt === attempt ? result.inspection : null;
  useEffect(() => {
    const controller = new AbortController();
    const fallback = { status: "unavailable", message: "Lookup failed. Review the transfer manually." };
    const performCheck = async () => {
      let inspection = fallback;
      try {
        const response = await fetch("/api/admin/orders/" + orderId + "/detection", {
          signal: controller.signal, cache: "no-store",
        });
        if (response.ok) inspection = (await response.json()).inspection || fallback;
      } catch {
        // A network interruption must never mark a proof paid or block manual review.
      }
      if (!controller.signal.aborted) setResult({ attempt, inspection });
    };
    performCheck();
    return () => controller.abort();
  }, [attempt, orderId]);
  return <aside className="mb-3 rounded-xl border border-[color:var(--admin-border)] p-3 text-sm">
    <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
      <strong>Ethereum mainnet</strong>
      {inspection && ["detected", "pending", "unavailable"].includes(inspection.status) &&
        <button type="button" className="font-bold text-[color:var(--brand-primary)]" onClick={() => setAttempt(attempt + 1)}>Recheck</button>}
    </div>
    <p role="status">{inspection?.message || "Checking transfer…"}</p>
    {inspection?.status === "detected" && <p className="mt-1 text-[color:var(--muted)]">Confirm the sender, time and value in the order currency before approval.</p>}
  </aside>;
}

function OrderProof({ payment, orderId }) {
  if (!payment) return null;
  const details = [
    ["Payment", payment.coin + " / " + payment.network],
    ["Amount", formatMoney(payment.amount, payment.currency) + " " + payment.currency],
    ["Wallet ending in", payment.walletAddress?.slice(-8)],
    ["Transaction hash", payment.transactionHash],
    ["Contact", payment.contactName + " · " + payment.contactEmail],
    ["Company", payment.company],
    ["Requirements", payment.requirements],
    ["Region", payment.targetRegion],
    ["Industry", payment.targetIndustry],
    ["File format", payment.desiredFormat],
    ["Extra notes", payment.extraNotes],
    ["Reviewed by", payment.reviewedBy?.name || payment.reviewedBy?.email],
    ["Review note", payment.adminNote],
  ];
  return (
    <section className="py-0">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-lg font-bold">Manual crypto proof</h3>
        <AdminStatusBadge status={payment.reviewStatus} />
      </div>
      {payment.proofFile?.viewUrl ? (
        <a href={payment.proofFile.viewUrl} target="_blank" rel="noreferrer" className="mb-3 block rounded-xl border border-[color:var(--admin-border)] bg-[color:var(--admin-soft)] p-2">
          <Image unoptimized width={520} height={400} src={payment.proofFile.viewUrl} alt="Payment proof screenshot" className="max-h-72 w-full rounded-lg object-contain" />
          <span className="mt-2 block text-center text-sm font-bold text-[color:var(--brand-primary)]">Open proof</span>
        </a>
      ) : <p className="mb-3 text-sm">No proof image available.</p>}
      {payment.lookupEligible && payment.reviewStatus === "PENDING" && payment.transactionHash && <EthereumTransfer key={orderId} orderId={orderId} />}
      <dl className="grid gap-x-4 gap-y-2 text-sm sm:grid-cols-[8rem_minmax(0,1fr)]">
        {details.filter(([, value]) => value).map(([key, value]) => <div key={key} className="sm:contents">
          <dt className="text-[color:var(--muted)]">{key}</dt>
          <dd className="whitespace-pre-wrap font-semibold">{value}</dd>
        </div>)}
      </dl>
    </section>
  );
}

const queues = ["review", ...STATUS_OPTIONS.map((s) => s.toLowerCase()), "fulfilled"];

export default function AdminOrdersClient({ initialOrders = [] }) {
  const router = useRouter();
  const params = useSearchParams();
  const requested = params.get("queue");
  const initialQuery = params.get("search") || "";
  const queue = queues.includes(requested) ? requested : "all";
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState(null);
  const query = search?.source === initialQuery ? search.value : initialQuery;
  function setQuery(value) { setSearch({ source: initialQuery, value }); }
  const [pending, setPending] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [activeId, setActiveId] = useState("");
  const trigger = useRef(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [draft, setDraft] = useState({});
  const active = orders.find((item) => item.id === activeId);
  const visibleOrders = useMemo(() => {
    const term = query.trim().toLowerCase();
    return orders.filter((order) => {
      if (queue === "review" ? !pendingReview(order) : queue !== "all" && order.status !== queue.toUpperCase()) return false;
      return !term || [
        order.id, order.customer?.name, order.customer?.email, order.manualPayment?.contactEmail,
        order.manualPayment?.contactName, order.manualPayment?.transactionHash, order.status, order.paymentStatus,
        ...order.items.map((item) => item.title),
      ].some((value) => value?.toLowerCase().includes(term));
    });
  }, [orders, query, queue]);

  function changeQueue(next) {
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("queue");
    else url.searchParams.set("queue", next);
    window.history.replaceState(null, "", url.toString());
  }

  function openOrder(order, button) {
    trigger.current = button;
    setActiveId(order.id);
    setDraft({ status: order.status, note: order.note || "" });
    setMessage("");
    setError("");
  }

  async function applyAction(action, delivery) {
    if (pending || !active) return;
    const path = "/api/admin/orders/" + active.id;
    const review = action === "verify" || action === "reject";
    const label = active.id.slice(0, 8);
    const messages = {
      save: "Order " + label + " updated.",
      verify: "Payment for " + label + " verified.",
      reject: "Payment proof for " + label + " rejected.",
      fulfill: "Order " + label + " fulfilled.",
      delete: "Order " + label + " deleted.",
    };
    setPending(action);
    setError("");
    setMessage("");
    try {
      let response;
      if (action === "delete") response = await fetch(path, { method: "DELETE" });
      else if (action === "fulfill") response = await fetch(path + "/fulfill", { method: "POST", body: delivery });
      else response = await fetch(path + (review ? "/manual-payment" : ""), {
        method: review ? "POST" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(review ? { action, adminNote: draft.note } : { ...draft, expectedStatus: active.status }),
      });
      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setError(payload.error || "Could not update this order.");
        return;
      }
      if (action === "delete") {
        setOrders((current) => current.filter((order) => order.id !== active.id));
        setConfirmDelete(false);
        setActiveId("");
      } else {
        setOrders((current) => current.map((order) => order.id === active.id ? payload.order : order));
        setDraft({ status: payload.order.status, note: action === "fulfill" ? draft.note : payload.order.note || "" });
      }
      setMessage(action === "verify" && payload.order?.status === "FULFILLED" ? "Payment verified. Matching files delivered." : messages[action]);
      router.refresh();
    } catch {
      setError("We couldn’t confirm this change. Refresh the orders page before retrying.");
    } finally {
      setPending("");
    }
  }

  const feedback = <>
    <AdminMessage>{message}</AdminMessage>
    <AdminMessage type="error">{error}</AdminMessage>
  </>;
  const changed = active && (draft.status !== active.status || draft.note !== active.note);
  const columns = "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,.85fr)_minmax(0,.7fr)_8.5rem]";
  return (
    <>
      <AdminPanel title="Order queue" description="Open an order to inspect proof, update notes or deliver a file.">
        <div className="space-y-4" id="payment-queue-focus" tabIndex={-1}>
          <AdminToolbar searchValue={query} onSearchChange={setQuery} searchPlaceholder="Search orders" searchLabel="Search orders by customer, dataset, order ID or transaction"
            filters={
              <AdminSelect aria-label="Order queue" value={queue} onChange={(event) => changeQueue(event.target.value)}>
                <option value="all">All statuses</option>
                <option value="review">Proof to review</option>
                {[...STATUS_OPTIONS, "FULFILLED"].map((status) => (
                  <option key={status} value={status.toLowerCase()}>{status.replaceAll("_", " ")}</option>
                ))}
              </AdminSelect>
            } />
          {!active && feedback}
          <p role="status" className="text-sm text-[color:var(--muted)]">{visibleOrders.length} of {orders.length} {orders.length === 1 ? "order" : "orders"}</p>
          {!visibleOrders.length ? <>
            <AdminEmptyState title={orders.length ? "No orders match" : "No orders yet"} description={orders.length ? "Try a different customer, reference or status." : "Orders will appear here after checkout."} />
            {(query || queue !== "all") && <AdminButton variant="ghost" onClick={() => { setQuery(""); changeQueue("all"); }}>Clear filters</AdminButton>}
          </> : <div className="divide-y divide-[color:var(--admin-border)]">
            <div className={"hidden gap-4 pb-3 text-xs font-bold text-[color:var(--muted)] lg:grid " + columns}>
              <span>Customer</span><span>Order</span><span>Status</span><span>Total</span><span>Action</span>
            </div>
            {visibleOrders.map((order) => (
              <article key={order.id} className={"grid items-center gap-3 py-4 text-sm [overflow-wrap:anywhere] sm:grid-cols-2 lg:gap-4 " + columns}>
                <div className="min-w-0">
                  <h3 className="font-bold">{customer(order)}</h3>
                  <p className="mt-1 text-xs text-[color:var(--muted)]">{order.customer?.email || order.manualPayment?.contactEmail}</p>
                  <p className="mt-1 text-xs text-[color:var(--muted)]">{formatDate(order.createdAt)} UTC · {order.id.slice(0, 8)}</p>
                </div>
                <div className="min-w-0">
                  <p className="line-clamp-2 font-semibold">{order.items.map((item) => item.title).join(", ")}</p>
                  {order.manualPayment && <p className="mt-1 text-xs text-[color:var(--muted)]">{order.manualPayment.coin} / {order.manualPayment.network}</p>}
                </div>
                <div><AdminStatusBadge status={order.status}>{pendingReview(order) ? "Review proof" : order.manualPayment?.reviewStatus === "REJECTED" ? "Proof rejected" : undefined}</AdminStatusBadge></div>
                <strong className="tabular-nums">{formatMoney(order.totalAmount, order.currency)}</strong>
                <AdminButton variant={pendingReview(order) ? "primary" : "ghost"} aria-haspopup="dialog" onClick={(event) => openOrder(order, event.currentTarget)}>
                  {pendingReview(order) ? "Review order" : "Open order"}
                </AdminButton>
              </article>
            ))}
          </div>}
        </div>
      </AdminPanel>
      {active && <PaymentDrawer title={"Order " + active.id.slice(0, 8)} subtitle={customer(active) + " · " + formatMoney(active.totalAmount, active.currency) + " " + active.currency}
        returnTo={trigger.current} busy={Boolean(pending) || confirmDelete} onClose={() => setActiveId("")}>
        <div className="space-y-6">
          <div className="rounded-2xl border border-[color:var(--admin-border)] bg-[color:var(--admin-soft)] p-4">
            <div className="flex flex-wrap gap-2">
              <AdminStatusBadge status={active.status} />
              {active.paymentProvider && <AdminStatusBadge status={active.paymentStatus}>{active.paymentProvider} / {active.paymentStatus}</AdminStatusBadge>}
            </div>
            <p className="mt-3 text-xs text-[color:var(--muted)]">{active.id} · {formatDate(active.createdAt)} UTC</p>
            {active.customer?.email && <p className="mt-2 text-sm">{active.customer.email}</p>}
            <ul className="mt-3 space-y-2">
              {active.items.map((item) => <li key={item.id} className="flex flex-wrap justify-between gap-2 text-sm">
                <span>{item.title}{item.type === "DATASET" && " · " + item.quantity.toLocaleString("en-US") + " records"}</span>
                <strong>{formatMoney(item.totalAmount, active.currency)}</strong>
              </li>)}
            </ul>
          </div>
          <OrderProof orderId={active.id} payment={active.manualPayment} />
          <label className="block text-sm font-bold">Internal note
            <AdminTextarea className="mt-2" disabled={Boolean(pending)} value={draft.note} onChange={(event) => setDraft({ ...draft, note: event.target.value })} />
          </label>
          {pendingReview(active) && <section className="rounded-xl border border-[color:var(--admin-border)] p-4">
            <p className="mb-3 text-sm">Check the transfer, network and amount before approval. Rejecting the proof cancels the order.</p>
            <AdminActionGroup>
              <AdminButton disabled={!!pending} onClick={() => applyAction("verify")}>{pending === "verify" ? "Verifying…" : "Verify paid"}</AdminButton>
              <AdminButton variant="danger" disabled={!!pending} onClick={() => applyAction("reject")}>{pending === "reject" ? "Rejecting…" : "Reject proof"}</AdminButton>
            </AdminActionGroup>
          </section>}
          {active.status === "PAID" && <section className="rounded-xl border border-[color:var(--admin-border)] p-4">
            <h3 className="mb-3 font-bold">Delivery</h3>
            {active.fulfillmentReady && <AdminButton disabled={!!pending} onClick={() => applyAction("fulfill")}>{pending === "fulfill" ? "Fulfilling…" : active.manualPayment?.orderKind === "CUSTOM_DATABASE" ? "Mark delivered externally" : "Fulfill"}</AdminButton>}
            {active.manualPayment ? <form className="mt-3 space-y-3 text-sm" onSubmit={(event) => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              for (const item of active.items) {
                const key = "file:" + item.id;
                if (!data.get(key)?.size) data.delete(key);
              }
              if (!active.items.some((item) => data.has("file:" + item.id))) {
                setError("Choose a prepared file before uploading.");
                return;
              }
              applyAction("fulfill", data);
            }}>
              {active.items.map((item) => <PreparedFile key={item.id} item={item} busy={!!pending} />)}
              <AdminButton type="submit" disabled={!!pending}>{pending === "fulfill" ? "Delivering…" : "Upload and fulfill"}</AdminButton>
            </form> : !active.fulfillmentReady && <p className="text-sm">A matching source file is required before delivery.</p>}
          </section>}
          <div className="flex flex-wrap items-end gap-3">
            <label className="min-w-0 flex-1 text-sm font-bold">Order status
              <AdminSelect className="mt-2" value={draft.status} disabled={!!pending} onChange={(event) => setDraft({ ...draft, status: event.target.value })}>
                {workflowStatuses(active).map((status) => <option key={status} value={status}>{status.replaceAll("_", " ")}</option>)}
              </AdminSelect>
            </label>
            <AdminButton disabled={!!pending || !changed} onClick={() => applyAction("save")}>{pending === "save" ? "Saving…" : "Save changes"}</AdminButton>
          </div>
          {!confirmDelete && feedback}
          <div className="border-t border-[color:var(--admin-border)] pt-5">
            <AdminButton variant="danger" onClick={() => { setConfirmDelete(true); setMessage(""); setError(""); }} disabled={!!pending}>Delete order</AdminButton>
          </div>
        </div>
        <AdminPopup open={confirmDelete} tone="danger" title="Delete order?"
          description="This permanently deletes the order, its items and payment records. Use this only for test orders."
          onClose={pending ? undefined : () => setConfirmDelete(false)}
          actions={<>
            <AdminButton variant="ghost" onClick={() => setConfirmDelete(false)} disabled={!!pending}>Cancel</AdminButton>
            <AdminButton variant="danger" onClick={() => applyAction("delete")} disabled={!!pending}>{pending ? "Deleting…" : "Delete order"}</AdminButton>
          </>}>
          <p className="font-bold">{customer(active)} · {formatMoney(active.totalAmount, active.currency)}</p>
          <p className="my-2 break-all text-sm">{active.id}</p>
          {confirmDelete && feedback}
        </AdminPopup>
      </PaymentDrawer>}
    </>
  );
}

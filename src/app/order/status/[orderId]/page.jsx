import Link from "next/link";
import OrderTimeline from "../OrderTimeline";
import { hasReceipt } from "@/server/orders/billing.mjs";
import CopyOrderReference from "../CopyOrderReference";
import { FiCheckCircle, FiClock, FiAlertCircle } from "react-icons/fi";
import { cookies } from "next/headers";
import { getSessionUser } from "@/server/auth/session.mjs";
import { GUEST_ORDER_COOKIE, hasGuestOrderAccess, orderStatusPath } from "@/server/orders/guest-access.mjs";
import { getOrderStatus, orderStatusContent, presentOrderStatus } from "@/server/orders/status.mjs";

export const dynamic = "force-dynamic";
export const metadata = { title: "Order status", robots: { index: false, follow: false } };

export default async function OrderStatusPage({ params }) {
  const { orderId } = await params;
  const [cookieStore, user] = await Promise.all([cookies(), getSessionUser()]);
  const guestAccess = hasGuestOrderAccess(orderId, cookieStore.get(GUEST_ORDER_COOKIE)?.value);
  const order = await getOrderStatus(orderId, { userId: user?.id, guestAccess });
  const status = order ? presentOrderStatus(order) : null;
  const content = status ? orderStatusContent[status.state] : {
    title: "Order status unavailable",
    detail: "Open the status page from the browser you used at checkout, sign in to your account, or contact support for help.",
  };

  const stages = ["awaiting", "review", "verified", "preparing", "ready", "delivered"];
  const stage = stages.indexOf(status?.state);
  const inProgress = stage >= 0 && stage < 4;
  const Icon = inProgress ? FiClock : stage >= 4 || status?.state === "refunded" ? FiCheckCircle : FiAlertCircle;
  return (
    <section className="pl-page max-w-3xl" aria-labelledby="order-status-heading">
      <div className="pl-panel">
        <Icon aria-hidden="true" className="mb-4 text-3xl text-[color:var(--pl-accent)]" />
        <h1 id="order-status-heading" className="text-3xl font-extrabold tracking-tight">{content.title}</h1>
        <p className="mt-3 leading-relaxed text-[color:var(--pl-quiet)]">{content.detail}</p>
        {status?.state === "rejected" && <p className="mt-3 text-sm font-semibold">Keep your screenshot and transaction hash for support. Do not send another payment.</p>}

        {order && (
          <>
            <OrderTimeline order={order} state={status.state} />
            <dl className="mt-6 grid gap-4 rounded-2xl bg-[color:var(--pl-tint)] p-4 sm:grid-cols-[minmax(0,1fr)_auto]">
              <CopyOrderReference orderId={order.id} />
              <div>
                <dt className="text-sm text-[color:var(--pl-quiet)]">Order total</dt>
                <dd className="mt-1 font-semibold">{new Intl.NumberFormat("en-US", { style: "currency", currency: order.currency }).format(Number(order.totalAmount))}</dd>
              </div>
              {order.manualPaymentSubmission && (
                <div>
                  <dt className="text-sm text-[color:var(--pl-quiet)]">Payment method</dt>
                  <dd className="mt-1 font-semibold">{order.manualPaymentSubmission.coin} / {order.manualPaymentSubmission.network}</dd>
                </div>
              )}
            </dl>
            <ul className="mt-4 divide-y divide-[color:var(--pl-line)] text-sm">
              {order.items.map((item) => {
                const grant = status.downloads.find((download) => download.itemId === item.id);
                const previous = item.downloadGrants.find((download) => download.userId === order.userId);
                return <li className="py-3" key={item.id}>
                  <div className="flex flex-wrap justify-between gap-2">
                    <span>{item.title}{item.type === "DATASET" ? " · " + item.quantity.toLocaleString("en-US") + " records" : ""}</span>
                    <strong>{new Intl.NumberFormat("en-US", { style: "currency", currency: order.currency }).format(item.totalAmount)}</strong>
                  </div>
                  {grant ? <>
                    <p className="my-2 text-[color:var(--pl-quiet)]">{grant.remaining} downloads left · Expires {grant.expiresAt.toISOString().slice(0, 16).replace("T", " ")} UTC</p>
                    {!order.userId && <a className="btn btn-primary" href={orderStatusPath(order.id) + "/download/" + grant.id}>Download {item.title}</a>}
                  </> : previous && order.status === "FULFILLED" && <p className="mt-2 font-semibold">
                    {previous.downloadCount >= previous.maxDownloads ? "Download limit reached." : "Download link expired."} Contact support with your order reference.
                  </p>}
                </li>;
              })}
            </ul>
            <div className="flex flex-wrap gap-x-5 text-sm">
              <a className="pl-link inline-flex min-h-11 items-center" download href={orderStatusPath(order.id) + "/billing/invoice"}>Download invoice</a>
              {hasReceipt(order) && <a className="pl-link inline-flex min-h-11 items-center" download href={orderStatusPath(order.id) + "/billing/receipt"}>Download receipt</a>}
            </div>
            {!order.userId && <p className="mt-5 text-sm text-[color:var(--pl-quiet)]">Bookmark this page and return in the same browser. Keep its cookies to access your guest order.</p>}
          </>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[color:var(--pl-line)] pt-4">
          {status?.state === "ready" && order.userId && <Link href="/account/downloads" className="btn btn-primary">Open downloads</Link>}
          {status?.state === "rejected" && <Link href="/contact" className="btn btn-primary">Contact support</Link>}
          {order && <a className={inProgress ? "btn btn-primary" : "inline-flex min-h-11 items-center rounded-xl border border-[color:var(--pl-line)] px-4 font-semibold"} href={orderStatusPath(order.id)}>Refresh status</a>}
          {(!order || order.userId) && <Link href="/account/orders" className="inline-flex min-h-11 items-center px-3 font-semibold">Account orders</Link>}
          {status?.state !== "rejected" && <Link href="/contact" className="pl-link inline-flex min-h-11 items-center px-3">Contact support</Link>}
        </div>
      </div>
    </section>
  );
}

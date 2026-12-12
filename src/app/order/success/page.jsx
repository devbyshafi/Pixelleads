import Link from "next/link";
import { redirect } from "next/navigation";
import { isOrderId, orderStatusPath } from "@/server/orders/guest-access.mjs";

export const metadata = { title: "Order status", robots: { index: false, follow: false } };

export default async function OrderSuccessPage({ searchParams }) {
  const { orderId } = await searchParams;
  if (isOrderId(orderId)) redirect(orderStatusPath(orderId));

  return (
    <section className="pl-page max-w-2xl" aria-labelledby="order-return-title">
      <div className="pl-panel">
        <h1 id="order-return-title" className="text-3xl font-extrabold tracking-tight">Find your order</h1>
        <p className="mt-3 leading-relaxed text-[color:var(--pl-quiet)]">
          For a guest order, open the status page you saved after checkout in the same browser. If you signed in when ordering, check your account. Have your order reference ready when contacting support.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link href="/account/orders" className="btn btn-primary">Account orders</Link>
          <Link href="/contact" className="inline-flex min-h-11 items-center font-semibold text-[color:var(--pl-accent)]">Contact support</Link>
        </div>
      </div>
    </section>
  );
}

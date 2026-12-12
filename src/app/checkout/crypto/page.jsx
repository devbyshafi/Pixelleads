import Link from "next/link";
import { redirect } from "next/navigation";
import CryptoPaymentClient from "../../components/CryptoPaymentClient";
import { getPublishedDatasetBySlug } from "@/server/catalog/service.mjs";
import { paymentInstructions } from "@/server/payments/crypto.mjs";
import { orderQuantity } from "@/lib/dataset-pricing";
import { requireUser } from "@/server/auth/session.mjs";
import { checkoutQuote } from "@/server/orders/quotes.mjs";
import { priceCart } from "@/server/orders/cart.mjs";
import { parseCart } from "@/lib/cart";
import { orderStatusPath } from "@/server/orders/guest-access.mjs";

export const dynamic = "force-dynamic";
export const metadata = { title: "Crypto payment", robots: { index: false, follow: false } };

function Unavailable({ cart = false }) {
  return <section className="pl-page max-w-2xl">
    <h1>{cart ? "Check your cart" : "Quote unavailable"}</h1>
    <p className="my-4">{cart ? "Check availability and quantities before paying." : "This quote is unavailable or has expired. Check your account for an updated quote."}</p>
    <Link className="btn btn-primary" href={cart ? "/cart" : "/account/quotes"}>{cart ? "Return to cart" : "Your quotes"}</Link>
    <p className="mt-5">Already sent a payment? <Link className="pl-link" href="/contact">Contact support</Link> with your payment proof. Do not pay again.</p>
  </section>;
}

export default async function CryptoCheckoutPage({ searchParams }) {
  const params = (await searchParams) || {};
  const mode = String(params.orderKind || params.mode || "").toLowerCase() === "custom" ? "custom" : "dataset";
  const { methods, expiresAt } = await paymentInstructions();

  if (params.cart !== undefined) {
    const cart = parseCart(params.cart);
    const priced = cart && await priceCart(cart, { preview: true });
    if (!priced?.total || params.quoteId || mode === "custom") return <Unavailable cart />;
    return <CryptoPaymentClient mode="cart" cart={priced} methods={methods} expiresAt={expiresAt} />;
  }
  if (params.quoteId !== undefined) {
    const user = await requireUser();
    const quote = await checkoutQuote(params.quoteId, user.id);
    if (!quote) return <Unavailable />;
    if (quote.orderId) redirect(orderStatusPath(quote.orderId));
    return <CryptoPaymentClient mode="custom" quote={quote} methods={methods} expiresAt={expiresAt} />;
  }
  if (mode === "custom") return <CryptoPaymentClient mode="custom" methods={methods} expiresAt={expiresAt} />;

  const slug = String(params.slug || "").trim();
  if (!slug) redirect("/datasets");
  const dataset = await getPublishedDatasetBySlug(slug, { includePreview: false });
  if (!dataset) redirect("/datasets");
  const selectedRecords = orderQuantity(dataset, params.records);
  if (!selectedRecords) redirect(`/datasets/${encodeURIComponent(slug)}`);
  return <CryptoPaymentClient mode="dataset" dataset={dataset} selectedRecords={selectedRecords} methods={methods} expiresAt={expiresAt} />;
}

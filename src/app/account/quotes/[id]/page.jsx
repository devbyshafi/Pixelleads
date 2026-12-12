import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { requireUser } from "@/server/auth/session.mjs";
import { customerQuote, decideQuote, quoteStatus } from "@/server/quotes.mjs";
import { checkoutQuote } from "@/server/orders/quotes.mjs";
import QuoteSheet from "../../../components/QuoteSheet";

export const metadata = { title: "Review quote", robots: { index: false, follow: false } };

async function respond(formData) {
  "use server";
  const user = await requireUser();
  const id = String(formData.get("quoteId"));
  const key = (await cookies()).get("pl_quote_" + id)?.value;
  const ok = await decideQuote(user, id, key, formData.get("decision"));
  if (!ok) redirect("/account/quotes?changed=1");
  redirect("/account/quotes/" + id);
}

export default async function QuotePage({ params }) {
  const user = await requireUser();
  const { id } = await params;
  const key = (await cookies()).get("pl_quote_" + id)?.value;
  const quote = await customerQuote(user, id, key);
  if (!quote) {
    return <div className="pl-page max-w-3xl space-y-5">
      <h1>Quote unavailable</h1>
      <p>Open the original email link and sign in with the account used for this request.</p>
      <Link className="pl-link" href="/contact">Contact support</Link>
    </div>;
  }
  const status = quoteStatus(quote);
  const approved = status === "APPROVED" && await checkoutQuote(id, user.id);
  return (
    <div className="pl-page max-w-4xl space-y-6">
      <Link className="pl-link" href="/account/quotes">All quotes</Link>
      <h1>Custom dataset quote</h1>
      <QuoteSheet quote={quote} customer={quote.customOrderRequest} status={status} />
      {status === "SENT" && quote.customOrderRequest.status === "QUOTED" ? (
        <form action={respond} className="space-y-3">
          <input type="hidden" name="quoteId" value={id} />
          <p>Approval lets you continue to crypto checkout. No payment will be taken automatically.</p>
          <div className="flex flex-wrap items-center gap-5">
            <button className="btn btn-primary" type="submit" name="decision" value="APPROVED">Approve quote</button>
            <button className="pl-link min-h-11" type="submit" name="decision" value="REJECTED">Decline quote</button>
          </div>
        </form>
      ) : approved ? (
        approved.orderId ? <Link className="btn btn-primary" href={"/order/status/" + approved.orderId}>View order status</Link> :
          <Link className="btn btn-primary" href={{ pathname: "/checkout/crypto", query: { orderKind: "custom", quoteId: id } }}>Pay with crypto</Link>
      ) : status === "PAID" ? <Link className="btn btn-primary" href="/account/orders">View orders</Link> :
        <p>This quote is no longer available for approval. <Link className="pl-link" href="/contact">Contact the team</Link></p>}
    </div>
  );
}

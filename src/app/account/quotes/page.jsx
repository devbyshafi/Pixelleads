import Link from "next/link";
import { requireUser } from "@/server/auth/session.mjs";
import { quoteStatus } from "@/server/quotes.mjs";
import prisma from "@/server/prisma.mjs";

export default async function AccountQuotes({ searchParams }) {
  const user = await requireUser();
  const rows = await prisma.quote.findMany({
    where: { customOrderRequest: { userId: user.id }, status: { not: "DRAFT" } },
    select: { id: true, summary: true, status: true, expiresAt: true, amount: true, currency: true },
    orderBy: { createdAt: "desc" },
  });
  return <div className="pl-page max-w-5xl space-y-6">
    <Link className="pl-link" href="/account">My account</Link>
    <h1>Quotes</h1>
    {(await searchParams)?.changed && <p role="status">The quote changed. Check its current status below.</p>}
    {!rows.length && <p className="pl-panel">No quotes yet. If you requested a quote as a guest, open your private email link to review it here.</p>}
    {rows.map((quote) => <Link key={quote.id} href={"/account/quotes/" + quote.id}
      className="pl-panel flex flex-wrap items-center justify-between gap-3 hover:underline">
      <div className="min-w-0 flex-1">
        <strong className="line-clamp-2">{quote.summary}</strong>
        <p className="mt-1 text-sm text-[color:var(--pl-quiet)]">{quoteStatus(quote)} · {quote.id.slice(0, 8)}</p>
      </div>
      <strong>{quote.currency} {Number(quote.amount).toFixed(2)}</strong>
    </Link>)}
    <Link href="/custom-orders" className="btn btn-primary">Request a dataset</Link>
  </div>;
}

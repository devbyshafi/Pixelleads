import Link from "next/link";
import { z } from "zod";
import { AdminButton, AdminEmptyState, AdminInput, AdminLinkButton, AdminPageHeader, AdminPanel, AdminSelect, AdminStatusBadge } from "../../components/AdminUi";
import { DeliveryNotice, MailboxPages } from "../../components/MailboxTools";
import QuoteSheet from "../../components/QuoteSheet";
import QuoteBuilder, { CopyPrivateLink } from "./QuoteBuilder";
import { dateLabel, pageNumber, requireWorkspace } from "@/server/admin/communications.mjs";
import { quoteStatus } from "@/server/quotes.mjs";
import { quoteLink } from "@/server/mail-links.mjs";
import prisma from "@/server/prisma.mjs";

export const dynamic = "force-dynamic";
const path = "/admin/quotes";
const pageSize = 12;

export default async function QuotesPage({ searchParams }) {
  await requireWorkspace("quotes");
  const params = await searchParams;
  const search = String(params?.q || "").trim().slice(0, 130);
  const page = pageNumber(params?.page);
  const filter = ["needs", "sent", "approved", "draft"].includes(params?.filter) ? params.filter : "";
  const query = { q: search, filter };
  const where = {
    ...(filter === "needs" ? { status: { in: ["NEW", "QUALIFIED"] } } :
      filter === "sent" ? { status: "QUOTED" } :
      filter === "approved" ? { status: "APPROVED" } :
      filter === "draft" ? { quotes: { some: { status: "DRAFT" } } } : {}),
    ...(search ? { OR: ["contactName", "contactEmail", "company"].map((field) => ({
      [field]: { contains: search, mode: "insensitive" },
    })) } : {}),
  };
  const [total, requests] = await Promise.all([
    prisma.customOrderRequest.count({ where }),
    prisma.customOrderRequest.findMany({
      where, orderBy: [{ updatedAt: "desc" }, { id: "desc" }], skip: (page - 1) * pageSize, take: pageSize,
      select: { id: true, status: true, contactName: true, company: true, createdAt: true,
        quotes: { orderBy: { updatedAt: "desc" }, take: 1, select: { status: true, expiresAt: true } } },
    }),
  ]);
  const selected = z.string().uuid().safeParse(params?.requestId).success ? params.requestId : requests[0]?.id;
  const request = selected && await prisma.customOrderRequest.findUnique({
    where: { id: selected },
    include: { user: { select: { email: true } }, quotes: { orderBy: { updatedAt: "desc" } } },
  });
  return (
    <div className="space-y-5 [overflow-wrap:anywhere]">
      <AdminPageHeader title="Quotes" description="Price a custom list, preview the quote and invite the customer to approve it."
        actions={<AdminLinkButton variant="ghost" href="/admin/custom-orders">Custom requests</AdminLinkButton>} />
      <DeliveryNotice />
      <form action={path} className="grid items-end gap-3 sm:grid-cols-[minmax(10rem,1fr)_minmax(10rem,0.5fr)_auto_auto]" key={JSON.stringify(query)}>
        <label className="grid gap-2 text-sm font-semibold">Search
          <AdminInput type="search" name="q" defaultValue={search} placeholder="Name, email or company" />
        </label>
        <label className="grid gap-2 text-sm font-semibold">Stage
          <AdminSelect name="filter" defaultValue={filter}>
            <option value="">All requests</option><option value="needs">Needs a quote</option>
            <option value="draft">Has draft</option><option value="sent">Quoted</option><option value="approved">Approved</option>
          </AdminSelect>
        </label>
        <AdminButton type="submit">Apply</AdminButton>
        <Link className="py-3 text-sm font-bold underline" href={path}>Clear</Link>
      </form>
      <div className="grid items-start gap-5 xl:grid-cols-[minmax(17rem,0.72fr)_minmax(0,1.4fr)]">
        <AdminPanel title={total === 1 ? "1 request" : total + " requests"}>
          {!requests.length && <AdminEmptyState title="No matching requests" description="Custom dataset requests appear here." />}
          <nav aria-label="Custom requests" className="space-y-2">
            {requests.map((item) => (
              <Link key={item.id} className="block space-y-2 rounded-xl border border-[color:var(--admin-border)] p-3 hover:bg-[color:var(--admin-soft)] aria-[current=page]:border-[color:var(--brand-primary)] aria-[current=page]:bg-[color:var(--admin-soft)]"
                href={{ pathname: path, query: { ...query, page, requestId: item.id }, hash: "request" }}
                aria-current={selected === item.id ? "page" : undefined}>
                <span className="block font-bold">{item.company || item.contactName}</span>
                <span className="flex flex-wrap items-center justify-between gap-1 text-sm text-[color:var(--muted)]">
                  {dateLabel(item.createdAt)}
                  <AdminStatusBadge status={item.quotes.length ? quoteStatus(item.quotes[0]) : item.status} />
                </span>
              </Link>
            ))}
          </nav>
          <MailboxPages path={path} page={page} pageSize={pageSize} total={total} query={query} />
        </AdminPanel>
        {request && <QuoteWorkspace key={request.id} request={request} />}
      </div>
    </div>
  );
}

function QuoteWorkspace({ request }) {
  const draft = request.quotes.find((quote) => quote.status === "DRAFT");
  const editable = !["PAID", "DELIVERED", "CLOSED"].includes(request.status) &&
    !request.quotes.some((quote) => quoteStatus(quote) === "APPROVED");
  const history = request.quotes.filter((quote) => quote.status !== "DRAFT");
  const today = new Date().toISOString().slice(0, 10);
  const expires = (draft?.expiresAt || new Date(Date.parse(today) + 14 * 86400000)).toISOString().slice(0, 10);
  const initial = draft ? {
    id: draft.id, version: draft.updatedAt.toISOString(), summary: draft.summary,
    lines: Array.isArray(draft.lineItems) ? draft.lineItems.filter((item) => Number.isInteger(item?.unitCents)).map((item) => ({
      description: item.description, quantity: String(item.quantity), unitPrice: (item.unitCents / 100).toFixed(2),
    })) : [],
  } : null;
  const recipient = request.user?.email || request.contactEmail;
  const details = [request.company, request.desiredFormat, request.budget && "Budget " + request.currency + " " + String(request.budget),
    ...[request.targetIndustries, request.targetRegions].flatMap((list) => Array.isArray(list) ? list.filter((v) => typeof v === "string") : []),
  ].filter(Boolean);

  return (
    <div className="min-w-0 scroll-mt-24 space-y-5" id="request">
      <AdminPanel title={request.contactName} description={recipient} action={<AdminStatusBadge status={request.status} />}>
        {details.length > 0 && <p className="mb-3 text-sm text-[color:var(--muted)]">{details.join(" · ")}</p>}
        <p className="whitespace-pre-wrap text-sm leading-relaxed">{request.brief}</p>
      </AdminPanel>
      {history.map((quote, index) => {
        const status = quoteStatus(quote);
        const showLink = ["SENT", "APPROVED"].includes(status) && ["APPROVED", "QUOTED"].includes(request.status);
        return (
          <details key={quote.id} className="admin-fold" open={!draft && !index}>
            <summary>{status} · {quote.currency} {Number(quote.amount).toFixed(2)} · {dateLabel(quote.createdAt)}</summary>
            <div className="space-y-4">
              <QuoteSheet quote={quote} customer={request} status={status} />
              {showLink && <CopyPrivateLink href={quoteLink(quote.id)} />}
            </div>
          </details>
        );
      })}
      {editable && (
        <AdminPanel title={draft ? "Edit draft" : history.length ? "Prepare a new quote" : "Build a quote"}>
          <QuoteBuilder key={initial?.version || "new"} requestId={request.id} recipient={recipient} draft={initial} today={today} expires={expires}>
            {draft && <QuoteSheet quote={draft} customer={request} status="Draft" />}
          </QuoteBuilder>
        </AdminPanel>
      )}
    </div>
  );
}

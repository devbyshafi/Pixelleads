const date = (value) => new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
}).format(value);

export default function QuoteSheet({ quote, customer, status }) {
  const currency = /^[A-Z]{3}$/.test(quote.currency) ? quote.currency : "USD";
  const money = new Intl.NumberFormat("en-US", { style: "currency", currency });
  const items = Array.isArray(quote.lineItems) ? quote.lineItems.filter((item) =>
    typeof item?.description === "string" && Number.isSafeInteger(item.quantity) &&
    Number.isSafeInteger(item.amount) && Number.isSafeInteger(item.unitCents)
  ) : [];

  return (
    <article className="overflow-hidden rounded-2xl border border-[color:var(--admin-border,var(--pl-line))] bg-[color:var(--admin-surface,var(--pl-paper))] text-sm [overflow-wrap:anywhere]">
      <header className="flex flex-wrap items-center justify-between gap-3 bg-[#103b2f] px-5 py-5 text-white sm:px-7">
        <span className="text-xl font-extrabold tracking-tight">Pixelleads</span>
        <span className="text-[13px] font-bold uppercase tracking-widest text-[#c2f3de]">Quote {quote.id.slice(0, 8)} · {status}</span>
      </header>
      <div className="space-y-6 p-5 sm:p-7">
        <div className="flex flex-wrap justify-between gap-4">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[color:var(--muted)]">Prepared for</p>
            <strong className="text-lg">{customer.contactName}</strong>
            {customer.company && <p>{customer.company}</p>}
          </div>
          <div>
            <p>Created {date(quote.createdAt)}</p>
            {quote.expiresAt && <p className="mt-1 font-bold">Valid through {date(quote.expiresAt)} UTC</p>}
          </div>
        </div>
        <div>
          <p className="mb-2 font-bold">Scope and delivery</p>
          <p className="whitespace-pre-wrap leading-relaxed">{quote.summary}</p>
        </div>
        {items.length > 0 && <ol className="divide-y divide-[color:var(--admin-border,var(--pl-line))] border-y border-[color:var(--admin-border,var(--pl-line))]">
          {items.map(({ description, quantity, unitCents, amount }, index) => (
            <li className="flex flex-wrap items-center justify-between gap-2 py-4 tabular-nums" key={index}>
              <div className="min-w-0 flex-1">
                <p className="font-bold">{description}</p>
                <p className="mt-1 text-[color:var(--muted)]">{quantity.toLocaleString("en-US")} × {money.format(unitCents / 100)}</p>
              </div>
              <strong>{money.format(amount / 100)}</strong>
            </li>
          ))}
        </ol>}
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="font-semibold">Total ({currency})</span>
          <strong className="text-2xl tracking-tight tabular-nums">{money.format(Number(quote.amount))}</strong>
        </div>
      </div>
    </article>
  );
}

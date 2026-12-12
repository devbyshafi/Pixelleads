import Link from "next/link";
import { mailMode } from "@/server/email.mjs";

export function DeliveryNotice() {
  const mode = mailMode();
  if (!["preview", "unconfigured"].includes(mode)) return null;
  return <p className="rounded-xl border border-[color:var(--admin-border)] bg-[color:var(--admin-soft)] px-4 py-3 text-sm">
    <strong>{mode === "preview" ? "Preview mode" : "Email unavailable"}</strong>{" · "}
    {mode === "preview" ? "Changes are saved here. No emails leave this site." : "Configure a mail provider and run the email worker to send messages."}
  </p>;
}

export function MailboxPages({ page, pageSize, total, query, path }) {
  const count = Math.max(1, Math.ceil(total / pageSize));
  const href = (target) => ({ pathname: path, query: { ...query, page: target } });
  if (count === 1 && page === 1) return null;
  return <nav aria-label="Results" className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
    {page > 1 && <Link className="py-2 font-semibold underline" href={href(Math.min(page - 1, count))}>Previous</Link>}
    <span>Page {page} of {count}</span>
    {page < count && <Link className="py-2 font-semibold underline" href={href(page + 1)}>Next</Link>}
  </nav>;
}

import Link from "next/link";
import { AdminButton, AdminEmptyState, AdminInput, AdminPageHeader, AdminPanel, AdminSelect, AdminStatusBadge, AdminTextarea } from "../../components/AdminUi";
import AdminMailboxForm from "../../components/AdminMailboxForm";
import { DeliveryNotice, MailboxPages } from "../../components/MailboxTools";
import { dateLabel, pageNumber, requireWorkspace } from "@/server/admin/communications.mjs";
import { mailMode } from "@/server/email.mjs";
import prisma from "@/server/prisma.mjs";

export const dynamic = "force-dynamic";
const endpoint = "/api/admin/newsletter";
const path = "/admin/newsletter";
const pageSize = 12;

function DraftFields({ draft }) {
  return <>
    <label className="grid gap-2 text-sm font-semibold">Subject
      <AdminInput name="subject" required minLength={2} maxLength={150} defaultValue={draft?.subject} placeholder="New datasets this month" />
    </label>
    <label className="grid gap-2 text-sm font-semibold">Email body
      <AdminTextarea name="body" required rows={6} minLength={5} maxLength={10000} defaultValue={draft?.body} placeholder="What’s new in the catalog?" />
    </label>
    <p className="text-sm text-[color:var(--muted)]">We’ll include the catalog link and a personal unsubscribe link.</p>
  </>;
}

function Campaign({ campaign, active }) {
  const preview = mailMode() === "preview";
  const draft = campaign.status === "DRAFT";
  return (
    <details className="admin-fold">
      <summary>
        <span className="min-w-0 flex-1">
          <span className="block">{campaign.subject}</span>
          <span className="mt-1 block text-sm font-normal text-[color:var(--muted)]">{dateLabel(campaign.createdAt)} · {draft ? active + " eligible" : campaign.recipientCount + " recipients"}</span>
        </span>
        <AdminStatusBadge status={campaign.status} />
      </summary>
      <div className="space-y-4">
        <div className="rounded-xl border border-[color:var(--admin-border)] bg-[color:var(--admin-soft)] p-5">
          <p className="mb-3 text-lg font-bold">{campaign.subject}</p>
          <p className="whitespace-pre-wrap text-sm leading-relaxed">{campaign.body}</p>
          <p className="mt-5 text-sm font-bold">Browse datasets</p>
          <p className="mt-5 border-t border-[color:var(--admin-border)] pt-3 text-xs text-[color:var(--muted)]">Unsubscribe from catalog updates</p>
        </div>
        {campaign.status === "PREVIEW" && <p className="text-sm">Local preview recorded. No emails were sent.</p>}
        {campaign.status === "FAILED" && <p role="alert">Queueing was interrupted. Check the email worker before creating another campaign.</p>}
        {draft && <>
          {active > 0 && mailMode() !== "unconfigured" ? (
            <AdminMailboxForm endpoint={endpoint} fields={{ id: campaign.id, recipients: active, subject: campaign.subject, body: campaign.body }}
              action="queue" submit={preview ? "Run local preview" : "Queue for " + active + " subscribers"}
              confirm={preview ? "Record a preview for this draft? No email will be sent." : "Queue this saved email to " + active + " active subscribers?"} />
          ) : <p className="text-sm text-[color:var(--muted)]">Sending requires at least one active subscriber and a configured mail provider or preview mode.</p>}
          <details className="admin-fold">
            <summary>Edit draft</summary>
            <AdminMailboxForm endpoint={endpoint} fields={{ id: campaign.id }} action="draft" submit="Save changes">
              <DraftFields draft={campaign} />
            </AdminMailboxForm>
          </details>
          <AdminMailboxForm endpoint={endpoint} fields={{ id: campaign.id }} action="delete" submit="Delete draft" variant="danger" confirm="Delete this unsent draft?" />
        </>}
      </div>
    </details>
  );
}

export default async function NewsletterPage({ searchParams }) {
  await requireWorkspace("newsletter");
  const params = await searchParams;
  const page = pageNumber(params?.page);
  const subscribers = params?.tab === "subscribers";
  const q = String(params?.q || "").slice(0, 150).trim();
  const status = ["active", "unsubscribed"].includes(params?.status) ? params.status : "";
  const where = {
    ...(status ? { unsubscribedAt: status === "active" ? null : { not: null } } : {}),
    ...(q ? { email: { contains: q, mode: "insensitive" } } : {}),
  };
  const range = { skip: (page - 1) * pageSize, take: pageSize, orderBy: { createdAt: "desc" } };
  const [active, unsubscribed, total, rows] = await Promise.all([
    prisma.newsletterSignup.count({ where: { unsubscribedAt: null } }),
    prisma.newsletterSignup.count({ where: { unsubscribedAt: { not: null } } }),
    subscribers ? prisma.newsletterSignup.count({ where }) : prisma.newsletterCampaign.count(),
    subscribers ? prisma.newsletterSignup.findMany({ where, ...range }) : prisma.newsletterCampaign.findMany(range),
  ]);

  return (
    <div className="space-y-5 [overflow-wrap:anywhere]">
      <AdminPageHeader title="Newsletter" description={active + " active subscribers · " + unsubscribed + " unsubscribed"}>
        <nav className="flex flex-wrap gap-2 text-sm font-semibold" aria-label="Newsletter">
          {[["Campaigns", path], ["Subscribers", path + "?tab=subscribers"]].map(([label, href], index) => (
            <Link key={href} href={href} aria-current={Boolean(index) === subscribers ? "page" : undefined}
              className="rounded-xl px-4 py-3 hover:bg-[color:var(--admin-soft)] aria-[current=page]:bg-[color:var(--brand-primary)] aria-[current=page]:text-[color:var(--admin-on-primary)]">{label}</Link>
          ))}
        </nav>
      </AdminPageHeader>
      <DeliveryNotice />
      {subscribers ? (
        <AdminPanel title="Subscribers">
          <form key={q + status} action={path} className="mb-4 grid gap-3 md:grid-cols-[minmax(0,1fr)_14rem_auto]">
            <input type="hidden" name="tab" value="subscribers" />
            <AdminInput aria-label="Search email" type="search" name="q" defaultValue={q} placeholder="Search by email" />
            <AdminSelect name="status" defaultValue={status} aria-label="Subscription status">
              <option value="">All subscribers</option><option value="active">Active</option><option value="unsubscribed">Unsubscribed</option>
            </AdminSelect>
            <AdminButton type="submit">Apply</AdminButton>
          </form>
          {!rows.length && <AdminEmptyState title="No subscribers here" description="Newsletter signups from the homepage will appear here." />}
          <ul className="divide-y divide-[color:var(--admin-border)]">
            {rows.map((subscriber) => (
              <li key={subscriber.email} className="flex flex-wrap items-center justify-between gap-4 py-4">
                <div className="min-w-0"><p className="font-semibold">{subscriber.email}</p>
                  <p className="mt-1 text-sm text-[color:var(--muted)]">{subscriber.source} · Joined {dateLabel(subscriber.createdAt)}</p></div>
                {subscriber.unsubscribedAt ? <span className="text-sm">Unsubscribed {dateLabel(subscriber.unsubscribedAt)}</span> :
                  <AdminMailboxForm endpoint={endpoint} action="unsubscribe" submit="Unsubscribe" variant="ghost"
                    fields={{ email: subscriber.email }} confirm={"Stop catalog emails to " + subscriber.email + "?"} />}
              </li>
            ))}
          </ul>
        </AdminPanel>
      ) : (
        <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <AdminPanel title="Campaigns" description="Open a draft to review the message and audience.">
            {!rows.length && <AdminEmptyState title="No campaigns yet" description="Start by saving a draft." />}
            <div className="space-y-3">{rows.map((campaign) => <Campaign key={campaign.id} campaign={campaign} active={active} />)}</div>
          </AdminPanel>
          <AdminPanel title="New campaign">
            <AdminMailboxForm endpoint={endpoint} action="draft" submit="Save draft" reset>
              <DraftFields />
            </AdminMailboxForm>
          </AdminPanel>
        </div>
      )}
      <MailboxPages page={page} pageSize={pageSize} total={total} path={path} query={subscribers ? { tab: "subscribers", q, status } : {}} />
    </div>
  );
}

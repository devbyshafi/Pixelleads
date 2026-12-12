import Link from "next/link";
import { z } from "zod";
import { AdminButton, AdminEmptyState, AdminInput, AdminPageHeader, AdminPanel, AdminSelect, AdminStatusBadge, AdminTextarea } from "../../components/AdminUi";
import AdminMailboxForm from "../../components/AdminMailboxForm";
import { DeliveryNotice, MailboxPages } from "../../components/MailboxTools";
import { dateLabel, pageNumber, requireWorkspace } from "@/server/admin/communications.mjs";
import { listAdminAssignees } from "@/server/admin/service.mjs";
import { mailMode } from "@/server/email.mjs";
import prisma from "@/server/prisma.mjs";

export const dynamic = "force-dynamic";
const statuses = { OPEN: "Open", WAITING_ON_TEAM: "Waiting on team", WAITING_ON_CUSTOMER: "Waiting on customer", CLOSED: "Closed" };
const endpoint = "/api/admin/support";
const pageSize = 12;

export default async function SupportInbox({ searchParams }) {
  const staff = await requireWorkspace("support");
  const params = await searchParams;
  const search = String(params?.q || "").trim().slice(0, 130);
  const page = pageNumber(params?.page);
  const category = ["CONTACT", "REFUND"].includes(params?.category) ? params.category : "";
  const status = Object.hasOwn(statuses, params?.status) ? params.status : "";
  const filter = ["mine", "open", "unassigned"].includes(params?.filter) ? params.filter : "";
  const query = { q: search, category, status, filter };
  const where = {
    ...(category ? { category } : {}),
    ...(status ? { status } : filter === "open" ? { status: { not: "CLOSED" } } : {}),
    ...(filter === "mine" ? { assignedToId: staff.id } : filter === "unassigned" ? { assignedToId: null } : {}),
    ...(search ? { OR: ["contactName", "contactEmail", "subject", "phone", "orderReference"].map((name) => ({
      [name]: { contains: search, mode: "insensitive" },
    })) } : {}),
  };
  const [total, threads, assignees] = await Promise.all([
    prisma.supportThread.count({ where }),
    prisma.supportThread.findMany({ where, orderBy: [{ updatedAt: "desc" }, { id: "desc" }], skip: (page - 1) * pageSize, take: pageSize }),
    listAdminAssignees(),
  ]);
  const selectedId = z.string().uuid().safeParse(params?.thread).success ? params.thread : threads[0]?.id;
  const selected = selectedId ? await prisma.supportThread.findUnique({
    where: { id: selectedId }, include: { messages: { orderBy: { createdAt: "asc" }, include: { author: { select: { name: true, email: true } } } } },
  }) : null;

  return (
    <div className="space-y-5 [overflow-wrap:anywhere]">
      <AdminPageHeader title="Support inbox" description="Review messages, assign the next reply and track refund requests." />
      <DeliveryNotice />
      <form action="/admin/support" key={JSON.stringify(query)} className="grid items-end gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(10rem,1.5fr)_1fr_1fr_1fr_auto_auto]">
        <label className="grid gap-2 text-sm font-semibold">Search
          <AdminInput type="search" name="q" defaultValue={search} placeholder="Name, email or order" />
        </label>
        <label className="grid gap-2 text-sm font-semibold">Type
          <AdminSelect name="category" defaultValue={category}>
            <option value="">All types</option><option value="CONTACT">Contact</option><option value="REFUND">Refund</option>
          </AdminSelect>
        </label>
        <label className="grid gap-2 text-sm font-semibold">Status
          <AdminSelect name="status" defaultValue={status}>
            <option value="">Any status</option>
            {Object.entries(statuses).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </AdminSelect>
        </label>
        <label className="grid gap-2 text-sm font-semibold">Queue
          <AdminSelect name="filter" defaultValue={filter}>
            <option value="">Everyone</option><option value="mine">Assigned to me</option><option value="unassigned">Unassigned</option>
          </AdminSelect>
        </label>
        <AdminButton type="submit">Apply</AdminButton>
        <Link href="/admin/support" className="py-3 text-sm font-semibold underline">Clear</Link>
      </form>
      <div className="grid items-start gap-5 xl:grid-cols-[minmax(18rem,0.8fr)_minmax(0,1.35fr)]">
        <AdminPanel title={total === 1 ? "1 conversation" : total + " conversations"}>
          {!threads.length && <AdminEmptyState title="No messages here" description="New contact and refund requests appear here." />}
          <nav aria-label="Conversations" className="space-y-2">
            {threads.map((thread) => (
              <Link key={thread.id} href={{ pathname: "/admin/support", query: { ...query, page, thread: thread.id }, hash: "conversation" }}
                aria-current={selected?.id === thread.id ? "page" : undefined}
                className="block rounded-xl border border-[color:var(--admin-border)] p-3 hover:bg-[color:var(--admin-soft)] aria-[current=page]:border-[color:var(--brand-primary)] aria-[current=page]:bg-[color:var(--admin-soft)]">
                <span className="block font-bold">{thread.contactName || thread.subject}</span>
                <span className="my-1 block text-sm text-[color:var(--muted)]">{thread.category === "REFUND" ? "Refund" : "Contact"} · {dateLabel(thread.updatedAt)} · {thread.id.slice(0, 8)}</span>
                <span className="text-sm">{statuses[thread.status]} · {assignees.find((a) => a.id === thread.assignedToId)?.name || "Unassigned"}</span>
              </Link>
            ))}
          </nav>
          <MailboxPages page={page} pageSize={pageSize} total={total} query={query} path="/admin/support" />
        </AdminPanel>
        {selected && <Conversation key={selected.id} thread={selected} assignees={assignees} />}
      </div>
    </div>
  );
}

function Conversation({ thread, assignees }) {
  const fields = { id: thread.id, version: thread.updatedAt.toISOString() };
  const preview = mailMode() === "preview";
  return (
    <div className="min-w-0 scroll-mt-24" id="conversation">
      <AdminPanel title={thread.subject} action={<AdminStatusBadge status={thread.status} />}>
        <p className="mb-5 text-sm text-[color:var(--muted)]">{thread.contactEmail || thread.phone} · Reference {thread.id.slice(0, 8)}</p>
        {thread.orderReference && <p className="mb-5 text-sm">
          <Link className="font-bold underline" href={{ pathname: "/admin/orders", query: { search: thread.orderReference } }}>Find order</Link>
          {" · "}{thread.orderId ? "Linked to the signed-in buyer" : "Customer supplied reference. Verify ownership first."}
        </p>}
        <AdminMailboxForm endpoint={endpoint} fields={fields} action="assign" submit="Update conversation"
          className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-semibold">Owner
            <AdminSelect name="assignedToId" defaultValue={thread.assignedToId || ""}>
              <option value="">Unassigned</option>
              {assignees.map((user) => <option key={user.id} value={user.id}>{user.name}</option>)}
            </AdminSelect>
          </label>
          <label className="grid gap-2 text-sm font-semibold">Conversation status
            <AdminSelect name="status" defaultValue={thread.status}>
              {Object.entries(statuses).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
            </AdminSelect>
          </label>
        </AdminMailboxForm>
        <ol className="my-6 space-y-3">
          {thread.messages.map((message, index) => (
            <li key={message.id} className="rounded-xl bg-[color:var(--admin-soft)] p-4">
              <p className="text-sm font-semibold text-[color:var(--muted)]">{index ? message.author?.name || message.author?.email || "Team" : thread.contactName || "Customer"} · {dateLabel(message.createdAt)}</p>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed">{message.body}</p>
            </li>
          ))}
        </ol>
        {thread.contactEmail && <AdminMailboxForm endpoint={endpoint} fields={fields} action="reply" reset
          submit={preview ? "Save reply preview" : "Queue email reply"} confirm={preview ? "" : "Send a reply to " + thread.contactEmail + "?"}>
          <label className="grid gap-2 text-sm font-semibold">Reply by email
            <AdminTextarea name="body" required maxLength={5000} rows={4} />
          </label>
        </AdminMailboxForm>}
        {thread.phone && <a className="font-semibold underline" href={"https://wa.me/" + thread.phone.replace(/\D/g, "")} target="_blank" rel="noreferrer">Open WhatsApp</a>}
        <details className="admin-fold mt-5">
          <summary>Add an internal note</summary>
          <AdminMailboxForm endpoint={endpoint} fields={fields} action="note" reset submit="Save note">
            <label className="grid gap-2 text-sm font-semibold">Visible to staff only
              <AdminTextarea name="body" required maxLength={5000} />
            </label>
          </AdminMailboxForm>
        </details>
      </AdminPanel>
    </div>
  );
}

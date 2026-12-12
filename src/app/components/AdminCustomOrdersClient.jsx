"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  FiBriefcase,
  FiClock,
  FiDollarSign,
  FiFileText,
  FiMapPin,
  FiTarget,
  FiTrash2,
  FiZap,
} from "react-icons/fi";
import {
  AdminActionGroup,
  AdminButton,
  AdminEmptyState,
  AdminMessage,
  AdminLinkButton,
  AdminPopup,
  AdminSelect,
  AdminStatusBadge,
  AdminToolbar,
} from "./AdminUi";

const STATUS_OPTIONS = [
  "NEW",
  "QUALIFIED",
  "QUOTED",
  "APPROVED",
  "PAID",
  "DELIVERED",
  "CLOSED",
];

const STAGE_META = {
  NEW: {
    label: "Intake",
    note: "Review the brief",
    color: "#38bdf8",
  },
  QUALIFIED: {
    label: "Qualified",
    note: "Prepare a quote",
    color: "#78c8b9",
  },
  QUOTED: {
    label: "Quoted",
    note: "Follow up on the quote",
    color: "#a78bfa",
  },
  APPROVED: {
    label: "Approved",
    note: "Check for payment",
    color: "#34d399",
  },
  PAID: {
    label: "Paid",
    note: "Prepare delivery",
    color: "#fbbf24",
  },
  DELIVERED: {
    label: "Delivered",
    note: "Handoff complete",
    color: "#22c55e",
  },
  CLOSED: {
    label: "Closed",
    note: "Archived",
    color: "#94a3b8",
  },
};

const ACTIVE_STATUSES = new Set(["NEW", "QUALIFIED", "QUOTED", "APPROVED", "PAID"]);

function formatMoney(amount, currency) {
  if (amount == null) return "Budget not set";

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency || "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

function formatDate(value) {
  return new Intl.DateTimeFormat("en-GB", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    hourCycle: "h23",
    minute: "2-digit",
    timeZone: "UTC", timeZoneName: "short",
  }).format(new Date(value));
}

function ageInDays(value) {
  const created = new Date(value).getTime();
  if (!Number.isFinite(created)) return 0;
  return Math.max(0, Math.floor((Date.now() - created) / 86_400_000));
}

function SelectControl({ value, onChange, children, label }) {
  return (
    <label className="block min-w-0">
      {label ? <span className="mb-1.5 block text-[10px] font-black uppercase tracking-[0.14em] text-[color:var(--muted)]">{label}</span> : null}
      <AdminSelect value={value} onChange={(event) => onChange(event.target.value)}>
        {children}
      </AdminSelect>
    </label>
  );
}

function InfoPill({ icon: Icon, children }) {
  return (
    <span className="inline-flex min-h-8 max-w-full items-center gap-2 rounded-full border border-[color:var(--admin-border)] bg-[color:var(--admin-surface)] px-3 text-xs font-bold text-[color:var(--muted)]">
      <Icon className="shrink-0 text-[color:var(--brand-primary)]" />
      <span className="truncate">{children}</span>
    </span>
  );
}

function ChipGroup({ items, icon: Icon, fallback }) {
  const visible = (items || []).filter(Boolean);
  if (!visible.length && !fallback) return null;

  return (
    <div className="flex min-w-0 flex-wrap gap-2">
      {visible.length ? visible.map((item) => (
        <InfoPill key={item} icon={Icon}>{item}</InfoPill>
      )) : <InfoPill icon={Icon}>{fallback}</InfoPill>}
    </div>
  );
}

function OwnerAvatar({ owner }) {
  const label = owner?.name || owner?.email || "UA";
  return (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[color:var(--admin-border)] bg-[color:var(--admin-surface)] text-xs font-black text-[color:var(--text)]">
      {label.slice(0, 2).toUpperCase()}
    </span>
  );
}

export default function AdminCustomOrdersClient({
  search = "",
  initialRequests = [],
  assignees = [],
}) {
  const router = useRouter();
  const [requests, setRequests] = useState(initialRequests);
  const [statusFilter, setStatusFilter] = useState(search ? "ALL" : "ACTIVE");
  const [query, setQuery] = useState(search);
  const [pendingAction, setPendingAction] = useState("");
  const [notice, setNotice] = useState(null);
  const [deleteCandidate, setDeleteCandidate] = useState(null);
  const [drafts, setDrafts] = useState(() =>
    Object.fromEntries(
      initialRequests.map((request) => [
        request.id,
        {
          status: request.status,
          assignedToId: request.assignedTo?.id || "",
        },
      ])
    )
  );

  const stageCounts = useMemo(() => {
    const counts = Object.fromEntries(STATUS_OPTIONS.map((status) => [status, 0]));
    requests.forEach((request) => {
      counts[request.status] = (counts[request.status] || 0) + 1;
    });
    return counts;
  }, [requests]);

  const active = requests.filter(request => ACTIVE_STATUSES.has(request.status));
  const unassigned = active.filter(request => !request.assignedTo);
  const visibleRequests = useMemo(
    () =>
      requests.filter((request) => {
        const term = query.trim().toLowerCase();
        const matchesStatus =
          statusFilter === "ALL" ||
          (statusFilter === "UNASSIGNED" && !request.assignedTo && ACTIVE_STATUSES.has(request.status)) ||
          (statusFilter === "ACTIVE" && ACTIVE_STATUSES.has(request.status)) ||
          request.status === statusFilter;
        const matchesTerm =
          !term ||
          [
            request.id,
            request.contactName,
            request.contactEmail,
            request.company,
            request.brief,
            request.status,
            request.assignedTo?.name,
            request.assignedTo?.email,
            ...(request.targetRegions || []),
            ...(request.targetIndustries || []),
          ].some((value) => String(value || "").toLowerCase().includes(term));
        return matchesStatus && matchesTerm;
      }).sort((a,b) => Number(Boolean(a.assignedTo)) - Number(Boolean(b.assignedTo))),
    [query, requests, statusFilter]
  );

  async function changeRequest(id, options) {
    try {
      const response = await fetch("/api/admin/custom-orders/" + id, options);
      const payload = await response.json();
      if (!response.ok || !payload.ok) throw new Error(payload.error || "Could not update this request.");
      return payload;
    } catch (error) {
      setNotice({tone:"danger", description:error.message || "Refresh to check the request."});
      setDeleteCandidate(null);
      return null;
    } finally {
      setPendingAction("");
    }
  }

  async function saveRequest(requestId) {
    const current = requests.find((request) => request.id === requestId);
    if (current?.quoteCount && current.status === "QUOTED" && drafts[requestId].status !== current.status &&
        !window.confirm("Changing the stage will expire the customer’s open quote. Continue?")) return;
    setPendingAction(requestId);
    setNotice(null);

    const payload = await changeRequest(requestId, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...drafts[requestId], version: current.updatedAt }),
    });
    if (!payload) return;
    setRequests((current) => current.map((request) => (request.id === requestId ? payload.customOrder : request)));
    setDrafts((current) => ({
      ...current,
      [requestId]: {
        status: payload.customOrder.status,
        assignedToId: payload.customOrder.assignedTo?.id || "",
      },
    }));
    setNotice({
      tone: "success",
      title: "Request updated",
      description: `Custom request ${requestId.slice(0, 8)} was saved successfully.`,
    });
    router.refresh();
  }

  async function confirmDeleteRequest() {
    if (!deleteCandidate) return;

    const request = deleteCandidate;
    setPendingAction(`delete:${request.id}`);
    setNotice(null);

    if (!await changeRequest(request.id, { method: "DELETE" })) return;
    setRequests((current) => current.filter((item) => item.id !== request.id));
    setDrafts((current) => {
      const next = { ...current };
      delete next[request.id];
      return next;
    });
    setDeleteCandidate(null);
    setNotice({
      tone: "success",
      title: "Request deleted",
      description: `Custom request ${request.id.slice(0, 8)} was permanently removed.`,
    });
    router.refresh();
  }

  function updateDraft(requestId, patch) {
    setDrafts((current) => ({
      ...current,
      [requestId]: {
        ...current[requestId],
        ...patch,
      },
    }));
  }

  function renderControls(request, compact = false) {
    const draft = drafts[request.id];
    const fixed = request.quoteCount > 0 && ["APPROVED", "PAID", "DELIVERED"].includes(request.status);
    const stages = request.quoteCount ? STATUS_OPTIONS.filter((stage) =>
      stage === request.status || (!fixed && ["NEW", "QUALIFIED", "CLOSED"].includes(stage))
    ) : STATUS_OPTIONS;
    const canDelete = !request.quoteCount && !["PAID", "DELIVERED"].includes(request.status);
    const changed = draft.status !== request.status || draft.assignedToId !== (request.assignedTo?.id || "");
    return (
      <fieldset disabled={Boolean(pendingAction)} className={compact ? "space-y-3" : "grid min-w-0 gap-3 xl:grid-cols-[1fr_1fr_auto]"}>
        <SelectControl label="Stage" value={drafts[request.id]?.status || request.status} onChange={(value) => updateDraft(request.id, { status: value })}>
          {stages.map((status) => (
            <option key={status} value={status}>{STAGE_META[status].label}</option>
          ))}
        </SelectControl>
        <SelectControl label="Owner" value={drafts[request.id]?.assignedToId || ""} onChange={(value) => updateDraft(request.id, { assignedToId: value })}>
          <option value="">Unassigned</option>
          {request.assignedTo && !assignees.some(person => person.id === request.assignedTo.id) && (
            <option value={request.assignedTo.id} disabled>{request.assignedTo.name || request.assignedTo.email} (inactive)</option>
          )}
          {assignees.map((assignee) => (
            <option key={assignee.id} value={assignee.id}>{assignee.name} ({assignee.roles.join(", ")})</option>
          ))}
        </SelectControl>
        <AdminActionGroup>
          <AdminButton className="flex-1" onClick={() => saveRequest(request.id)} disabled={!changed || Boolean(pendingAction)}>
            {pendingAction === request.id ? "Saving…" : "Save changes"}
          </AdminButton>
          {canDelete && <AdminButton variant="danger" className="ml-auto" onClick={() => setDeleteCandidate(request)} disabled={pendingAction !== ""}>
            {pendingAction === `delete:${request.id}` ? "Deleting..." : "Delete"}
          </AdminButton>}
        </AdminActionGroup>
      </fieldset>
    );
  }

  function renderRequest(request, compact = false) {
    const meta = STAGE_META[request.status] || STAGE_META.NEW;
    const days = ageInDays(request.createdAt);
    const ownerLabel = request.assignedTo?.name || request.assignedTo?.email || "Unassigned";

    return (
      <article
        key={request.id}
        className="group relative overflow-hidden rounded-2xl border border-[color:var(--admin-border)] bg-[color:var(--admin-surface-strong)] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition hover:border-[color:var(--admin-border-strong)] sm:p-5"
        style={{
          "--stage-color": meta.color,
          backgroundImage: `radial-gradient(circle at 0% 0%, ${meta.color}22, transparent 24rem)`,
        }}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-70" style={{ background: `linear-gradient(90deg, transparent, ${meta.color}, transparent)` }} />
        <div className={compact ? "space-y-4" : "grid min-w-0 gap-5 md:grid-cols-2 xl:grid-cols-[minmax(210px,1fr)_minmax(230px,1.2fr)_minmax(270px,1fr)]"}>
          <div className="min-w-0">
            <div className="flex min-w-0 items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-base font-black text-[color:var(--text)]">{request.contactName}</p>
                <p className="mt-1 break-all text-xs font-semibold text-[color:var(--muted)]">{request.contactEmail}</p>
              </div>
              <AdminStatusBadge status={request.status}>{meta.label}</AdminStatusBadge>
            </div>
            <p className="mt-3 text-sm font-semibold text-[color:var(--brand-primary)]">{!request.assignedTo && ACTIVE_STATUSES.has(request.status) ? "Assign an owner" : meta.note}</p>
            <div className="mt-4 flex min-w-0 items-center gap-3 rounded-xl border border-[color:var(--admin-border)] bg-[color:var(--admin-soft)] p-3">
              <OwnerAvatar owner={request.assignedTo} />
              <div className="min-w-0">
                <p className="truncate text-xs font-black uppercase tracking-[0.14em] text-[color:var(--muted)]">Owner</p>
                <p className="truncate text-sm font-bold text-[color:var(--text)]">{ownerLabel}</p>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-xl border border-[color:var(--admin-border)] bg-[color:var(--admin-soft)] p-3">
                <p className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.14em] text-[color:var(--muted)]"><FiDollarSign /> Budget</p>
                <p className="mt-1 truncate text-sm font-black text-[color:var(--text)]">{formatMoney(request.budget, request.currency)}</p>
              </div>
              <div className="rounded-xl border border-[color:var(--admin-border)] bg-[color:var(--admin-soft)] p-3">
                <p className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.14em] text-[color:var(--muted)]"><FiClock /> Age</p>
                <p className="mt-1 truncate text-sm font-black text-[color:var(--text)]">{days ? `${days}d ago` : "Today"}</p>
              </div>
            </div>
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap gap-2">
              {request.company ? <InfoPill icon={FiBriefcase}>{request.company}</InfoPill> : null}
              {request.desiredFormat ? <InfoPill icon={FiFileText}>{request.desiredFormat}</InfoPill> : null}
              <InfoPill icon={FiZap}>{request.quoteCount} quote{request.quoteCount === 1 ? "" : "s"}</InfoPill>
            </div>
            <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-[color:var(--muted)]">{request.brief}</p>
            {(request.quoteCount > 0 || !["PAID", "DELIVERED", "CLOSED"].includes(request.status)) && <div className="mt-4">
              <AdminLinkButton variant="ghost" href={"/admin/quotes?requestId=" + request.id}>
                {request.quoteCount ? "Review quotes" : "Build quote"}
              </AdminLinkButton>
            </div>}
            <div className="mt-4 space-y-2">
              <ChipGroup items={request.targetIndustries} icon={FiTarget} fallback="No industry tags" />
              <ChipGroup items={request.targetRegions} icon={FiMapPin} fallback="No region tags" />
            </div>
          </div>

          <div className="min-w-0 rounded-2xl border border-[color:var(--admin-border)] bg-[color:var(--admin-soft)] p-3">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[color:var(--brand-primary)]">Assignment</p>
                <p className="mt-1 text-xs text-[color:var(--muted)]">{formatDate(request.createdAt)}</p>
              </div>
              <span className="rounded-full border border-[color:var(--admin-border)] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-[color:var(--muted)]">
                {request.id.slice(0, 8)}
              </span>
            </div>
            {renderControls(request, true)}
          </div>
        </div>
      </article>
    );
  }

  return (
    <div className="space-y-4">
      <AdminToolbar searchValue={query} onSearchChange={setQuery} searchPlaceholder="Search requests"
        filters={<AdminSelect aria-label="Filter by stage" value={statusFilter} onChange={event => setStatusFilter(event.target.value)}>
          <option value="ACTIVE">Open ({active.length})</option>
          <option value="UNASSIGNED">Unassigned ({unassigned.length})</option>
          <option value="ALL">All requests ({requests.length})</option>
          {STATUS_OPTIONS.map(status => <option key={status} value={status}>{STAGE_META[status].label} ({stageCounts[status]})</option>)}
        </AdminSelect>}
      />
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <button type="button" className="pl-link" onClick={() => {setQuery(""); setStatusFilter("UNASSIGNED");}}>{unassigned.length} unassigned</button>
        <span>{visibleRequests.length} shown</span>
        {(query || statusFilter !== "ACTIVE") && <button type="button" className="pl-link ml-auto" onClick={() => {setQuery(""); setStatusFilter("ACTIVE");}}>Reset</button>}
      </div>
      <AdminMessage type={notice?.tone === "danger" ? "error" : "info"}>{notice?.description}</AdminMessage>
      {visibleRequests.length ? visibleRequests.map(request => renderRequest(request)) : (
        <AdminEmptyState title="No matching requests" description="Choose another stage or clear your search to see more." />
      )}
      <AdminPopup
        open={Boolean(deleteCandidate)}
        tone="danger"
        title="Delete custom request?"
        description="This permanently removes the request from the admin pipeline. Use this only for test submissions or records you no longer need."
        onClose={pendingAction ? undefined : () => setDeleteCandidate(null)}
        actions={
          <>
            <AdminButton variant="ghost" onClick={() => setDeleteCandidate(null)} disabled={Boolean(pendingAction)}>
              Cancel
            </AdminButton>
            <AdminButton variant="danger" onClick={confirmDeleteRequest} disabled={Boolean(pendingAction)}>
              {pendingAction === `delete:${deleteCandidate?.id}` ? "Deleting..." : "Delete request"}
            </AdminButton>
          </>
        }
      >
        {deleteCandidate ? (
          <div className="rounded-2xl border border-[color:var(--admin-border)] bg-[color:var(--admin-soft)] p-4">
            <div className="flex items-start gap-3">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-rose-300/25 bg-rose-400/10 text-rose-100">
                <FiTrash2 />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-black text-[color:var(--text)]">{deleteCandidate.contactName}</p>
                <p className="mt-1 break-all text-xs text-[color:var(--muted)]">{deleteCandidate.contactEmail}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <AdminStatusBadge status={deleteCandidate.status}>{STAGE_META[deleteCandidate.status]?.label || deleteCandidate.status}</AdminStatusBadge>
                  <span className="rounded-full border border-[color:var(--admin-border)] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-[color:var(--muted)]">
                    {deleteCandidate.id.slice(0, 8)}
                  </span>
                  <span className="rounded-full border border-[color:var(--admin-border)] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-[color:var(--muted)]">
                    {formatMoney(deleteCandidate.budget, deleteCandidate.currency)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </AdminPopup>

    </div>
  );
}

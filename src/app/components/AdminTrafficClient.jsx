"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AdminButton,
  AdminChartPanel,
  AdminDataView,
  AdminEmptyState,
  AdminInsightCard,
  AdminMessage,
  AdminPanel,
  AdminStatusBadge,
  AdminToolbar,
} from "./AdminUi";

function formatDate(value) {
  if (!value) return "Never";
  return new Intl.DateTimeFormat("en-GB", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    hourCycle: "h23",
    minute: "2-digit",
    timeZone: "UTC", timeZoneName: "short",
  }).format(new Date(value));
}

function shortReferrer(value) {
  if (!value) return "Direct / none";
  try {
    return new URL(value).hostname.replace(/^www\./, "");
  } catch {
    return value;
  }
}

function VisitorIdentity({ visitor }) {
  return (
    <div className="min-w-0">
      <p className="truncate text-sm font-black text-white">{visitor.label}</p>
      <p className="mt-1 truncate text-xs text-[color:var(--muted)]">
        {visitor.email || `Visitor ${visitor.shortId}`}
      </p>
      <p className="mt-1 truncate text-[10px] font-black uppercase tracking-[0.12em] text-[color:var(--muted)]">
        {visitor.company || `${visitor.deviceType || "Device"} / ${visitor.browser || "Browser"}`}
      </p>
    </div>
  );
}

function TrafficList({ title, items, emptyText }) {
  return (
    <AdminPanel title={title}>
      <div className="space-y-2">
        {items.length ? items.map((item) => (
          <div key={item.path || item.referrer} className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/15 p-3">
            <span className="min-w-0">
              <span className="block truncate text-sm font-black text-white">{item.path || shortReferrer(item.referrer)}</span>
              {item.referrer ? <span className="mt-1 block truncate text-xs text-[color:var(--muted)]">{item.referrer}</span> : null}
            </span>
            <span className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1 text-xs font-black text-emerald-100">
              {item.views}
            </span>
          </div>
        )) : (
          <div className="rounded-xl border border-white/10 bg-black/15 p-4 text-sm font-semibold text-[color:var(--muted)]">{emptyText}</div>
        )}
      </div>
    </AdminPanel>
  );
}

export default function AdminTrafficClient({ initialSummary, initialVisitors }) {
  const [summary, setSummary] = useState(initialSummary);
  const [liveVisitors, setLiveVisitors] = useState(initialSummary?.recentVisitors?.filter((visitor) => visitor.isLive) || []);
  const [visitors, setVisitors] = useState(initialVisitors?.visitors || []);
  const [query, setQuery] = useState("");
  const [lastUpdated, setLastUpdated] = useState("");
  const [stale, setStale] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(initialVisitors?.total || 0);
  const [retry, setRetry] = useState(0);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    let timer;
    async function refresh() {
      const options = {cache: "no-store", signal: AbortSignal.any([controller.signal, AbortSignal.timeout(12000)])};
      try {
        const [summaryResponse, liveResponse] = await Promise.all([
          fetch("/api/admin/traffic/summary", options),
          fetch("/api/admin/traffic/live", options),
        ]);
        const [summaryPayload, livePayload] = await Promise.all([summaryResponse.json(), liveResponse.json()]);
        if (controller.signal.aborted) return;
        if (!summaryResponse.ok || !summaryPayload.ok || !liveResponse.ok || !livePayload.ok) {
          setStale(true);
          return;
        }
        setSummary(summaryPayload.summary);
        setLiveVisitors(livePayload.visitors);
        setStale(false);
        setLastUpdated(new Date().toLocaleTimeString());
      } catch {
        if (!controller.signal.aborted) setStale(true);
      } finally {
        if (!controller.signal.aborted) timer = window.setTimeout(refresh, 10000);
      }
    }
    refresh();
    return () => { controller.abort(); window.clearTimeout(timer); };
  }, [retry]);

  useEffect(() => {
    const controller = new AbortController();
    let timer;
    async function refreshProfiles() {
      try {
        const params = new URLSearchParams({page:String(page), pageSize:"50", search:query.trim()});
        const response = await fetch("/api/admin/traffic/visitors?" + params, {
          cache:"no-store", signal:AbortSignal.any([controller.signal, AbortSignal.timeout(12000)])
        });
        const payload = await response.json();
        if (controller.signal.aborted) return;
        if (!response.ok || !payload.ok) throw new Error("Could not refresh visitor profiles.");
        setVisitors(payload.visitors);
        setTotal(payload.total);
        setError("");
      } catch {
        if (!controller.signal.aborted) setError("Could not refresh the list. Showing the last available results.");
      } finally {
        if (!controller.signal.aborted) {
          setPending(false);
          timer = window.setTimeout(refreshProfiles, 30000);
        }
      }
    }
    timer = window.setTimeout(refreshProfiles, 250);
    return () => {controller.abort(); window.clearTimeout(timer);};
  }, [query, page, retry]);

  const knownCount = useMemo(() => visitors.filter((visitor) => visitor.isKnown).length, [visitors]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-3 items-center justify-between text-sm text-[color:var(--muted)]">
        <span>{lastUpdated ? "Last live update at " + lastUpdated : stale ? "Live updates unavailable" : "Checking for live updates…"}</span>
        <AdminButton variant="ghost" onClick={() => setRetry(value => value + 1)}>Refresh</AdminButton>
      </div>
      {stale && <AdminMessage type="error">Live data may be out of date. We’ll retry automatically.</AdminMessage>}
      <div className="admin-stats admin-live">
        <AdminInsightCard iconName="activity" label="Live visitors" value={summary.metrics.liveVisitors} detail="In the last 2 minutes" />
        <AdminInsightCard iconName="users" label="Visitors today" value={summary.metrics.visitorsToday} detail="Unique profiles · UTC" />
        <AdminInsightCard iconName="server" label="Page views today" value={summary.metrics.pageViewsToday} detail="Public pages · UTC" />
        <AdminInsightCard iconName="userCheck" label="Known email rate" value={`${summary.metrics.knownEmailRate}%`} detail={`${knownCount} known in current list`} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.4fr_0.8fr]">
        <AdminChartPanel
          title="24-hour traffic flow"
          description="Public page views and unique visitor count by hour."
          data={summary.activitySeries}
          series={[
            { dataKey: "pageViews", name: "Page views", color: "#78c8b9" },
            { dataKey: "visitors", name: "Visitors", color: "#38bdf8" },
          ]}
          height={300}
        />
        <AdminPanel title="Live room" description="Visitors with a heartbeat or page view in the last 2 minutes.">
          <div className="space-y-2">
            {liveVisitors.length ? liveVisitors.map((visitor) => (
              <article key={visitor.id} className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/15 p-3">
                <VisitorIdentity visitor={visitor} />
                <AdminStatusBadge status="READY">Live</AdminStatusBadge>
              </article>
            )) : (
              <AdminEmptyState title="No live visitors" description="Current public visitors will appear here within a few seconds." />
            )}
          </div>
        </AdminPanel>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <TrafficList title="Top pages" items={summary.topPages} emptyText="No page views in the last 24 hours." />
        <TrafficList title="Top referrers" items={summary.topReferrers} emptyText="No external referrers in the last 24 hours." />
      </div>

      <AdminPanel title="Visitor profiles" description="Known identities only appear after login, signup, checkout, contact, or custom request submission.">
        <div className="space-y-4">
          <AdminToolbar searchValue={query} onSearchChange={value => {setQuery(value);setPage(1);setPending(true);}} searchPlaceholder="Search visitors" />
          <div className="flex flex-wrap justify-between items-center gap-3 text-sm">
            <p role="status">{pending ? "Loading…" : total + " visitor profiles · Page " + page + " of " + Math.max(1, Math.ceil(total / 50))}</p>
            <div className="flex gap-2">
              {page > 1 && <AdminButton variant="ghost" disabled={pending} onClick={() => {setPage(page - 1);setPending(true);}}>Previous</AdminButton>}
              {page * 50 < total && <AdminButton variant="ghost" disabled={pending} onClick={() => {setPage(page + 1);setPending(true);}}>Next</AdminButton>}
            </div>
          </div>
          <AdminMessage type="error">{error}</AdminMessage>
          <AdminDataView
            items={visitors}
            columns="minmax(0,1.2fr) minmax(0,0.85fr) minmax(0,1fr) 80px 134px"
            emptyTitle={query ? "No matching visitors" : "No visitors tracked"}
            emptyDescription={query ? "Try another search or clear the filter." : "Consenting visitors will appear after a page view."}
            renderRow={{
              header: (
                <>
                  <span>Visitor</span>
                  <span>Device</span>
                  <span>Last page</span>
                  <span>Status</span>
                  <span>Last seen</span>
                </>
              ),
              body: (visitor) => (
                <article key={visitor.id} className="grid items-center gap-4 px-4 py-4 transition hover:bg-white/[0.025]" style={{ gridTemplateColumns: "minmax(0,1.2fr) minmax(0,0.85fr) minmax(0,1fr) 80px 134px" }}>
                  <VisitorIdentity visitor={visitor} />
                  <div className="min-w-0 text-xs text-[color:var(--muted)]">
                    <p className="truncate font-bold text-white">{visitor.deviceType || "Unknown"}</p>
                    <p className="mt-1 truncate">{visitor.browser || "Browser"} / {visitor.os || "OS"}</p>
                  </div>
                  <div className="min-w-0 text-xs text-[color:var(--muted)]">
                    <p className="truncate font-bold text-white">{visitor.lastPath || "/"}</p>
                    <p className="mt-1 truncate">{shortReferrer(visitor.lastReferrer)}</p>
                  </div>
                  <AdminStatusBadge status={visitor.isLive ? "READY" : visitor.isKnown ? "APPROVED" : "DRAFT"}>
                    {visitor.isLive ? "Live" : visitor.isKnown ? "Known" : "Anon"}
                  </AdminStatusBadge>
                  <p className="truncate text-xs font-bold text-[color:var(--muted)]">{formatDate(visitor.lastSeenAt)}</p>
                </article>
              ),
            }}
            renderCard={(visitor) => (
              <article key={visitor.id} className="rounded-2xl border border-white/10 bg-black/15 p-4">
                <div className="flex items-start justify-between gap-3">
                  <VisitorIdentity visitor={visitor} />
                  <AdminStatusBadge status={visitor.isLive ? "READY" : visitor.isKnown ? "APPROVED" : "DRAFT"}>
                    {visitor.isLive ? "Live" : visitor.isKnown ? "Known" : "Anon"}
                  </AdminStatusBadge>
                </div>
                <div className="mt-4 grid gap-3 text-xs text-[color:var(--muted)] sm:grid-cols-2">
                  <p className="min-w-0"><span className="block font-black uppercase tracking-[0.12em] text-white">Last page</span><span className="block break-words">{visitor.lastPath || "/"}</span></p>
                  <p className="min-w-0"><span className="block font-black uppercase tracking-[0.12em] text-white">Device</span>{visitor.deviceType || "Unknown"} / {visitor.browser || "Browser"}</p>
                  <p><span className="block font-black uppercase tracking-[0.12em] text-white">Sessions</span>{visitor.sessions}</p>
                  <p><span className="block font-black uppercase tracking-[0.12em] text-white">Last seen</span>{formatDate(visitor.lastSeenAt)}</p>
                </div>
              </article>
            )}
          />
        </div>
      </AdminPanel>
    </div>
  );
}

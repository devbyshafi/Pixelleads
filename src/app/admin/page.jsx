import Link from "next/link";
import prisma from "@/server/prisma.mjs";

import { getAdminDashboardData } from "@/server/admin/service.mjs";
import { getTrafficSummary } from "@/server/traffic/service.mjs";
import {
  AdminChartPanel,
  AdminInsightCard,
  AdminLinkButton,
  AdminPageHeader,
  AdminPanel,
  AdminQueueList,
} from "../components/AdminUi";

export const dynamic = "force-dynamic";

function formatMoney(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0, maximumFractionDigits: 2,
  }).format(amount || 0);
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

export default async function AdminPage() {
  const [dashboard, traffic, failed] = await Promise.all([
    getAdminDashboardData(),
    getTrafficSummary(),
    prisma.dataset.count({ where: { currentVersion: { previewStatus: "FAILED" } } }),
  ]);
  const { metrics } = dashboard;
  const paid = dashboard.analytics.breakdowns.orders.find((item) => item.name === "PAID")?.value || 0;
  const orderBreakdown = dashboard.analytics.breakdowns.orders.length
    ? dashboard.analytics.breakdowns.orders
    : [{ name: "No orders", value: 0 }];

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Store overview"
        description="Review payments, prepare deliveries and check the catalog."
        actions={<AdminLinkButton href="/admin/datasets?upload=1">Create dataset</AdminLinkButton>}
        stats={<>
          <AdminInsightCard iconName="file" href="/admin/orders?queue=review" label="Payment proofs" value={metrics.pendingManualPaymentCount} detail="Awaiting review" tone={metrics.pendingManualPaymentCount ? "warning" : "default"} />
          <AdminInsightCard iconName="orders" href="/admin/orders?queue=paid" label="Paid orders" value={paid} detail="Awaiting delivery" tone={paid ? "warning" : "default"} />
          <AdminInsightCard iconName="alert" href="/admin/datasets?preview=FAILED" label="Failed previews" value={failed} detail="Current versions" tone={failed ? "danger" : "default"} />
          <AdminInsightCard iconName="userCheck" href="/admin/custom-orders" label="Open requests" value={metrics.openCustomOrderCount} detail="Quotes and delivery" />
        </>}
      />
      <div className="grid gap-4 xl:grid-cols-[1.45fr_0.85fr]">
        <AdminChartPanel
          title="Activity over 14 days"
          description="Daily counts in UTC."
          data={dashboard.analytics.activitySeries}
          series={[
            { dataKey: "orders", name: "Orders", color: "#78c8b9" },
            { dataKey: "requests", name: "Requests", color: "#38bdf8" },
            { dataKey: "datasets", name: "Datasets", color: "#fbbf24" },
            { dataKey: "activity", name: "Audit", color: "#a78bfa" },
          ]}
          height={300}
        />
        <AdminPanel title="Store totals">
          <AdminQueueList items={[
            { title: formatMoney(metrics.revenueTotal) + " revenue", href: "/admin/orders", meta: metrics.orderCount + " orders · Paid and fulfilled revenue" },
            { title: metrics.publishedDatasetCount + " published datasets", href: "/admin/datasets", meta: metrics.datasetCount + " catalog entries" },
            { title: traffic.metrics.liveVisitors + " active visitors", href: "/admin/traffic", meta: traffic.metrics.pageViewsToday + " page views today" },
            { title: metrics.userCount + " accounts", href: "/admin/users", meta: "Customers and staff" },
          ]} />
        </AdminPanel>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <AdminPanel title="Recent orders" action={<Link href="/admin/orders" className="text-sm font-bold text-[color:var(--brand-primary)]">Open all</Link>}>
          <AdminQueueList
            items={dashboard.recentOrders.map((order) => ({
              id: `recent-order-${order.id}`,
              href: "/admin/orders",
              title: order.customer?.name || order.customer?.email || order.id,
              meta: `${formatMoney(order.totalAmount)} / ${order.paymentStatus || "payment n/a"}`,
              status: order.status,
            }))}
            emptyText="No orders yet."
          />
        </AdminPanel>

        <AdminPanel title="Recent custom requests" action={<Link href="/admin/custom-orders" className="text-sm font-bold text-[color:var(--brand-primary)]">Open all</Link>}>
          <AdminQueueList
            items={dashboard.recentCustomOrders.map((request) => ({
              id: `recent-request-${request.id}`,
              href: "/admin/custom-orders?search=" + encodeURIComponent(request.id),
              title: request.contactName,
              meta: request.assignedTo?.name || request.assignedTo?.email || "Unassigned",
              status: request.status,
            }))}
            emptyText="No custom requests yet."
          />
        </AdminPanel>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <AdminChartPanel
          title="Traffic in the last 24 hours" data={traffic.activitySeries}
          series={[
            { dataKey: "pageViews", name: "Page views", color: "#78c8b9" },
            { dataKey: "visitors", name: "Visitors", color: "#38bdf8" },
          ]}
          height={240}
          action={<Link href="/admin/traffic" className="pl-link">Open traffic</Link>}
        />
        <AdminChartPanel title="Orders by status" type="donut" breakdown={orderBreakdown} height={190} />
      </div>
      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <AdminPanel title="Recent datasets" action={<Link href="/admin/datasets" className="text-sm font-bold text-[color:var(--brand-primary)]">Open all</Link>}>
          <AdminQueueList
            items={dashboard.recentDatasets.map((dataset) => ({
              id: `recent-dataset-${dataset.id}`,
              href: "/admin/datasets?q=" + encodeURIComponent(dataset.slug),
              title: dataset.title,
              meta: `${dataset.slug} / v${dataset.version || "n/a"}`,
              status: dataset.previewStatus || dataset.status,
            }))}
            emptyText="No datasets uploaded yet."
          />
        </AdminPanel>

        <AdminPanel title="Recent activity">
          <div className="space-y-2">
            {dashboard.recentAuditLogs.length ? dashboard.recentAuditLogs.map((log) => (
              <article key={log.id} className="rounded-xl border border-white/10 bg-black/15 p-3">
                <p className="truncate text-sm font-bold text-white">{log.action}</p>
                <p className="mt-1 truncate text-xs text-[color:var(--muted)]">{log.actor?.email || "System"} / {formatDate(log.createdAt)}</p>
              </article>
            )) : <p className="text-sm text-[color:var(--muted)]">No audit events yet.</p>}
          </div>
        </AdminPanel>
      </div>
    </div>
  );
}

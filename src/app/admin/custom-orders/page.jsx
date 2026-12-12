import AdminCustomOrdersClient from "../../components/AdminCustomOrdersClient";
import { AdminChartPanel, AdminEmptyState, AdminPageHeader, AdminPanel } from "../../components/AdminUi";
import { listAdminAssignees, listAdminCustomOrders } from "@/server/admin/service.mjs";

export const dynamic = "force-dynamic";

function buildDailyRequests(requests) {
  const start = new Date();
  start.setUTCHours(0, 0, 0, 0);
  start.setUTCDate(start.getUTCDate() - 13);
  return Array.from({ length: 14 }, (_, index) => {
    const date = new Date(start);
    date.setUTCDate(start.getUTCDate() + index);
    const key = date.toISOString().slice(0, 10);
    return {
      date: key,
      label: new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", timeZone: "UTC" }).format(date),
      requests: requests.filter((request) => request.createdAt.slice(0, 10) === key).length,
    };
  });
}

function statusBreakdown(requests) {
  const counts = requests.reduce((acc, request) => {
    acc[request.status] = (acc[request.status] || 0) + 1;
    return acc;
  }, {});
  return Object.entries(counts).map(([name, value]) => ({ name, value }));
}

export default async function AdminCustomOrdersPage({ searchParams }) {
  const search = String((await searchParams)?.search || "");
  const [requests, assignees] = await Promise.all([
    listAdminCustomOrders(),
    listAdminAssignees(),
  ]);
  const loadByOwner = new Map();
  for (const request of requests) {
    if (["CLOSED", "DELIVERED"].includes(request.status)) continue;
    const id = request.assignedTo?.id || "unassigned";
    const name = request.assignedTo?.name || request.assignedTo?.email || "Unassigned";
    loadByOwner.set(id, { id, name, count: (loadByOwner.get(id)?.count || 0) + 1 });
  }
  return (
    <div className="space-y-5">
      <AdminPageHeader title="Custom requests" description="Assign incoming requests and track each quote through delivery." />
      {!requests.length ? (
        <AdminEmptyState title="No requests yet" description="Custom dataset requests will appear here for review." />
      ) : (
        <>
          <AdminCustomOrdersClient key={search} search={search} initialRequests={requests} assignees={assignees} />
          <details className="admin-fold">
            <summary>Request trends and assignments</summary>
            <div className="grid gap-4 xl:grid-cols-2">
              <AdminChartPanel
                title="Request intake"
                description="Requests submitted over the last 14 days."
                type="bar"
                data={buildDailyRequests(requests)}
                series={[{ dataKey: "requests", name: "Requests", color: "#38bdf8" }]}
                height={240}
              />
              <AdminChartPanel title="Requests by stage" type="donut" breakdown={statusBreakdown(requests)} height={220} />
              {loadByOwner.size > 0 && (
                <AdminPanel title="Open requests by owner" className="xl:col-span-2">
                  <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {Array.from(loadByOwner.values()).sort((a,b) => b.count - a.count).map(item => (
                      <div key={item.id} className="flex justify-between gap-2 rounded-xl bg-[color:var(--admin-soft)] px-4 py-3 text-sm">
                        <dt>{item.name}</dt>
                        <dd className="font-bold">{item.count}</dd>
                      </div>
                    ))}
                  </dl>
                </AdminPanel>
              )}
            </div>
          </details>
        </>
      )}
    </div>
  );
}

import AdminOrdersClient from "../../components/AdminOrdersClient";
import { AdminChartPanel, AdminInsightCard, AdminPageHeader } from "../../components/AdminUi";
import { listAdminOrders } from "@/server/admin/service.mjs";

export const dynamic = "force-dynamic";

function buildDailyOrders(orders) {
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
      orders: orders.filter((order) => order.createdAt.slice(0, 10) === key).length,
    };
  });
}

function breakdown(items, field) {
  const counts = items.reduce((acc, item) => {
    const key = item[field] || "UNKNOWN";
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});
  return Object.entries(counts).map(([name, value]) => ({ name, value }));
}

export default async function AdminOrdersPage() {
  const orders = await listAdminOrders();
  const paidCount = orders.filter((order) => order.status === "PAID").length;
  const fulfilledCount = orders.filter((order) => order.status === "FULFILLED").length;
  const revenueTotal = orders
    .filter((order) => ["PAID", "FULFILLED"].includes(order.status))
    .reduce((total, order) => total + Number(order.totalAmount || 0), 0);

  return (
    <div className="space-y-5">
      <AdminPageHeader
        eyebrow="Admin / Orders"
        title="Order fulfillment"
        description="Check submitted proof, manage delivery and keep notes on each order."
        stats={
          <>
            <AdminInsightCard iconName="orders" label="Orders" href="/admin/orders" value={orders.length} detail="all checkout records" />
            <AdminInsightCard tone={paidCount ? "warning" : "default"} iconName="alert" label="Paid queue" href="/admin/orders?queue=paid" value={paidCount} detail="ready to fulfill" />
            <AdminInsightCard iconName="check" label="Fulfilled" href="/admin/orders?queue=fulfilled" value={fulfilledCount} detail="completed delivery" />
            <AdminInsightCard iconName="download" label="Revenue" value={new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(revenueTotal)} detail="paid and fulfilled" />
          </>
        }
      />
      <AdminOrdersClient initialOrders={orders} />
      <div className="grid gap-4 xl:grid-cols-[1.25fr_0.75fr]">
        <AdminChartPanel
          title="Order intake"
          description="Checkout records created over the last 14 days."
          type="bar"
          data={buildDailyOrders(orders)}
          series={[{ dataKey: "orders", name: "Orders", color: "#78c8b9" }]}
          height={240}
        />
        <AdminChartPanel title="Workflow states" description="Current order queue distribution." type="donut" breakdown={breakdown(orders, "status")} height={240} />
      </div>
    </div>
  );
}

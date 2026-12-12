import {
  AdminPageHeader,
} from "../../components/AdminUi";
import AdminTrafficClient from "../../components/AdminTrafficClient";
import { getTrafficSummary, listTrafficVisitors } from "@/server/traffic/service.mjs";

export const dynamic = "force-dynamic";

export default async function AdminTrafficPage() {
  const [summary, visitors] = await Promise.all([
    getTrafficSummary(),
    listTrafficVisitors({ page: 1, pageSize: 50 }),
  ]);

  return (
    <div className="space-y-5">
      <AdminPageHeader
        eyebrow="Admin / Live Traffic"
        title="Site traffic"
        description="Activity on the storefront and its most visited pages."
      />
      <AdminTrafficClient initialSummary={summary} initialVisitors={visitors} />
    </div>
  );
}

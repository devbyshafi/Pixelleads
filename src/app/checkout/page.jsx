import { redirect } from "next/navigation";
import CheckoutDetail from "./CheckoutDetail";
import { getPublishedDatasetBySlug } from "@/server/catalog/service.mjs";
import { orderQuantity } from "@/lib/dataset-pricing";

export const dynamic = "force-dynamic";

export default async function CheckoutPage({ searchParams }) {
  const params = (await searchParams) || {};
  const slug = String(params.slug || "").trim();

  if (!slug) {
    redirect("/datasets");
  }

  const dataset = await getPublishedDatasetBySlug(slug, { includePreview: false });
  if (!dataset) {
    redirect("/datasets");
  }

  const selectedRecords = orderQuantity(dataset, params.records);
  if (!selectedRecords) redirect(`/datasets/${encodeURIComponent(slug)}`);

  return (
    <div className="w-full bg-transparent text-[var(--text)] transition-colors">
      <CheckoutDetail dataset={dataset} selectedRecords={selectedRecords} />
    </div>
  );
}

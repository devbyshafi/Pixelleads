import Link from "next/link";
import { datasetOffer, formatDatasetPrice } from "@/lib/dataset-pricing";
import { catalogFields, missingCatalogFields } from "@/lib/admin-catalog.mjs";
import { suggestMetadata } from "@/lib/market.mjs";
import { requireAdmin } from "@/server/auth/session.mjs";
import { canEditPrices } from "@/server/catalog/admin.mjs";
import AdminDatasetFeatured from "../../components/AdminDatasetFeatured";
import AdminDatasetBulkUpload from "../../components/AdminDatasetBulkUpload";
import styles from "../../components/AdminDataset.module.css";
import { hasFullSource } from "@/server/catalog/delivery.mjs";
import AdminDatasetUploadForm from "../../components/AdminDatasetUploadForm";
import AdminDatasetsClient from "../../components/AdminDatasetsClient";
import { AdminChartPanel, AdminInsightCard, AdminLinkButton, AdminPageHeader } from "../../components/AdminUi";
import prisma from "@/server/prisma.mjs";

export const dynamic = "force-dynamic";

function serializeDataset(dataset) {
  const { currentVersion, currentVersionId, prices, pricingTier, updatedAt, verifiedAt, ...fields } = dataset;
  const offer = datasetOffer({ ...fields, currentVersionId, pricingTier, price: prices[0] });
  const first = offer.options[0];
  const columns = currentVersion?.previews?.[0]?.columns;
  const inferred = suggestMetadata({ ...dataset, sampleColumns: Array.isArray(columns) ? columns : [] });
  const suggestions = Object.fromEntries(Object.entries(inferred).filter(([key, value]) => value && !fields[key]));
  return {
    ...fields, suggestions, suggestedDescription: inferred.description, missing: missingCatalogFields(fields),
    updatedAt: updatedAt.toISOString(), verifiedAt: verifiedAt?.toISOString() || null,
    previewStatus: dataset.currentVersion?.previewStatus || "PENDING",
    version: dataset.currentVersion?.version || "n/a",
    rowsLabel: dataset.currentVersion?.rowCount ? `${dataset.currentVersion.rowCount.toLocaleString("en-US")} ${dataset.currentVersion.sampleFileId ? "sample" : "source"} rows` : "Row count pending",
    priceLabel: first ? formatDatasetPrice(first.amount, offer.currency) + " for " + first.records.toLocaleString("en-US") + " records" : "Awaiting version",
    sourceReady: hasFullSource(dataset.currentVersion),
  };
}

const statuses = ["DRAFT", "PROCESSING", "PUBLISHED", "ARCHIVED"];
const previews = ["PENDING", "READY", "FAILED"];
const pageSize = 20;
const keys = Object.keys(catalogFields);
const missingFilters = keys.map((key) => ({ [key]: null }));
const focusLabels = {
  incomplete: "Incomplete listings",
  ...Object.fromEntries(keys.map((key) => [key, "Missing " + catalogFields[key].toLowerCase()])),
  unverified: "Unverified",
};

function CatalogHealth({ total, counts, incomplete }) {
  const complete = total - incomplete;
  return (
    <section className={styles.health} aria-label="Listing completeness">
      <div>
        <span className={styles.kicker}>Complete listings</span>
        <strong>{complete} <span>of {total}</span></strong>
        <progress max={total || 1} value={complete} aria-label="Complete listings" />
        <Link href="/admin/datasets?health=incomplete#catalog-list" className="pl-link text-sm">{incomplete} incomplete</Link>
      </div>
      <div>
        <span className={styles.kicker}>Missing information</span>
        <div className={styles.healthLinks}>
          {keys.map((key) => <Link key={key} href={"/admin/datasets?health=" + key + "#catalog-list"}>
            {catalogFields[key]} <strong>{total - counts[key]}</strong>
          </Link>)}
        </div>
      </div>
    </section>
  );
}

export default async function AdminDatasetsPage({ searchParams }) {
  const user = await requireAdmin();
  const params = await searchParams;
  const q = String(params.q || "").trim();
  const status = statuses.includes(params.status) ? params.status : "";
  const preview = previews.includes(params.preview) ? params.preview : "";
  const health = Object.hasOwn(focusLabels, params.health) ? params.health : "";
  const featured = params.featured === "1";
  const where = {
    AND: [
      ...(q ? [{ OR: ["displayName", "title", "slug", "industry"].map((key) => ({ [key]: { contains: q, mode: "insensitive" } })) }] : []),
      ...(status ? [{ status }] : []),
      ...(preview ? [preview === "PENDING" ?
        { OR: [{ currentVersionId: null }, { currentVersion: { previewStatus: preview } }] } :
        { currentVersion: { previewStatus: preview } }] : []),
      ...(featured ? [{ featuredRank: { not: null } }] : []),
      ...(health === "incomplete" ? [{ OR: missingFilters }] : []),
      ...(health === "unverified" ? [{ verifiedAt: null }] : []),
      ...(keys.includes(health) ? [{ [health]: null }] : []),
    ],
  };
  const [total, counts, incomplete, byStatus, byPreview] = await Promise.all([
    prisma.dataset.count({ where }),
    prisma.dataset.count({ select: Object.fromEntries(keys.map((key) => [key, true])) }),
    prisma.dataset.count({ where: { OR: missingFilters } }),
    prisma.dataset.groupBy({ by: ["status"], _count: true }),
    prisma.datasetVersion.groupBy({
      by: ["previewStatus"], where: { currentForDataset: { some: {} } }, _count: true,
    }),
  ]);
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(pages, Math.max(1, parseInt(params.page, 10) || 1));
  const datasets = await prisma.dataset.findMany({
    where, skip: (page - 1) * pageSize, take: pageSize,
    orderBy: featured ? [{ featuredRank: "asc" }] : [{ updatedAt: "desc" }, { id: "asc" }],
    select: {
      id: true, title: true, slug: true, tags: true, status: true,
      displayName: true, description: true, subtitle: true, country: true, audience: true, industry: true,
      featuredRank: true, verifiedAt: true, pricingGroup: true, pricingTier: true, updatedAt: true, currentVersionId: true,
      prices: { where: { isActive: true }, orderBy: [{ createdAt: "desc" }, { id: "desc" }], take: 1, select: { currency: true } },
      currentVersion: { select: {
        previewStatus: true, version: true, rowCount: true, sampleFileId: true, columnCount: true,
        previews: { where: { status: "READY" }, orderBy: { updatedAt: "desc" }, take: 1, select: { columns: true } },
        sourceFile: { select: { id: true, storageDriver: true } },
      } },
    },
  });
  const catalogCount = byStatus.reduce((sum, row) => sum + row._count, 0);
  const statusBreakdown = byStatus.map(({ status: name, _count: value }) => ({ name, value }));
  const previewCounts = Object.fromEntries(byPreview.map((row) => [row.previewStatus, row._count]));
  previewCounts.PENDING = catalogCount - (previewCounts.READY || 0) - (previewCounts.FAILED || 0);
  const previewBreakdown = Object.entries(previewCounts).map(([name, value]) => ({ name, value }));
  const publishedCount = byStatus.find((row) => row.status === "PUBLISHED")?._count || 0;
  const href = (target) => ({ pathname: "/admin/datasets", query: { q, status, preview, health, featured: featured ? "1" : "", page: target }, hash: "catalog-list" });

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Dataset catalog"
        stats={<>
          <AdminInsightCard iconName="database" label="All datasets" value={catalogCount} href="/admin/datasets" />
          <AdminInsightCard iconName="check" label="Published" value={publishedCount} href="/admin/datasets?status=PUBLISHED" />
          <AdminInsightCard iconName="activity" label="Preview pending" value={previewCounts.PENDING} href="/admin/datasets?preview=PENDING" />
          <AdminInsightCard iconName="alert" label="Failed previews" value={previewCounts.FAILED || 0} tone={previewCounts.FAILED ? "danger" : "default"} href="/admin/datasets?preview=FAILED" />
        </>}
        actions={<>
          <AdminLinkButton variant="ghost" href="/admin/pricing">Pricing</AdminLinkButton>
          <AdminDatasetFeatured />
          <AdminDatasetBulkUpload />
          <AdminDatasetUploadForm key={params.upload || "closed"} initialOpen={params.upload === "1"} />
        </>}
      />
      <CatalogHealth total={catalogCount} counts={counts} incomplete={incomplete} />
      <div id="catalog-list" className="space-y-4">
        <form key={JSON.stringify([q, status, preview, health, featured])} action="/admin/datasets#catalog-list" className={styles.filters} method="get">
          <label className="min-w-0 col-span-2 sm:col-span-1"><span className="pl-label">Search catalog</span><input className="pl-input" name="q" type="search" placeholder="Title or slug" defaultValue={q} /></label>
          {[["Status", "status", statuses, status], ["Preview", "preview", previews, preview]].map(([label, key, options, value]) =>
            <label key={key}><span className="pl-label">{label}</span><select className="pl-input" name={key} defaultValue={value}>
              <option value="">All</option>{options.map((option) => <option key={option}>{option}</option>)}
            </select></label>)}
          <label><span className="pl-label">Listing details</span>
            <select name="health" className="pl-input" defaultValue={health}>
              <option value="">All</option>
              {Object.entries(focusLabels).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
            </select>
          </label>
          <label className={styles.check}><input name="featured" type="checkbox" value="1" defaultChecked={featured} />Featured</label>
          <div className="flex gap-3 items-center">
            <button className="btn btn-primary text-sm">Apply filters</button>
            <Link className="pl-link py-3 text-center" href="/admin/datasets#catalog-list">Reset</Link>
          </div>
        </form>
        <nav className="flex flex-wrap items-center gap-4 text-sm text-[color:var(--muted)]" aria-label="Admin catalog pages">
          <span>{total} {total === 1 ? "result" : "results"} · Page {page} of {pages}</span>
          {page > 1 && <Link href={href(page - 1)} className="pl-link py-3">Previous</Link>}
          {page < pages && <Link href={href(page + 1)} className="pl-link py-3">Next</Link>}
        </nav>
        <AdminDatasetsClient key={JSON.stringify([q, status, preview, health, featured, page])} datasets={datasets.map(serializeDataset)} canPrice={canEditPrices(user)} />
      </div>
      <details className="admin-fold">
        <summary>Catalog and preview charts</summary>
        <div className="grid gap-4 xl:grid-cols-2">
          <AdminChartPanel title="Catalog status" type="donut" breakdown={statusBreakdown} height={220} />
          <AdminChartPanel title="Current previews" type="donut" breakdown={previewBreakdown} height={220} />
        </div>
      </details>
    </div>
  );
}

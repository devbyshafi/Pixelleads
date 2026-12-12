import { hasFullSource, readyQuantity } from "./delivery.mjs";
import { datasetOffer } from "../../lib/dataset-pricing.js";
import { suggestMetadata } from "../../lib/market.mjs";
import { publicPreview } from "./public-preview.mjs";

export function serializeCatalogDataset(dataset) {
  const version = dataset.currentVersion;
  const meta = suggestMetadata(dataset);
  const offer = datasetOffer(dataset);
  const preview = version?.previews?.[0] || null;
  const price = dataset.prices?.find((entry) => entry.isActive) || dataset.prices?.[0] || null;
  const sourceFile = version?.sourceFile || null;
  const sampleFile = version?.sampleFile || null;

  const hasPreview = Boolean(preview?.columnCount && preview?.rowCount && preview.status === "READY");
  return {
    id: dataset.id,
    slug: dataset.slug,
    title: dataset.displayName || dataset.title,
    pricingGroup: offer.type,
    pricingTier: dataset.pricingTier ? {group:offer.type, quantities:dataset.pricingTier.quantities, amountCents:dataset.pricingTier.amountCents} : null,
    country: meta.country, industry: meta.industry, audience: meta.audience,
    featuredRank: dataset.featuredRank,
    verifiedAt: dataset.verifiedAt?.toISOString() || null,
    sampleColumns: publicPreview(preview)?.columns || [],
    subtitle: dataset.subtitle,
    description: dataset.description || meta.description,
    tags: dataset.tags || [],
    status: dataset.status,
    publishedAt: dataset.publishedAt?.toISOString() || null,
    currentVersionId: dataset.currentVersionId || null,
    fulfillmentReady: hasFullSource(version),
    readyQuantity: readyQuantity(version),
    hasPreview,
    version: version
      ? {
          id: version.id,
          number: version.version,
          previewStatus: version.previewStatus,
          rowCount: version.rowCount,
          columnCount: version.columnCount,
          sheetCount: version.sheetCount,
          createdAt: version.createdAt.toISOString(),
        }
      : null,
    price: version ? {
      id: price?.id ?? null, amount: offer.options[0]?.amount,
      currency: price?.currency || "USD",
    } : null,
    preview: preview?.rows ? publicPreview(preview) : null,
    sourceFile: sourceFile
      ? {
          id: sourceFile.id,
          originalName: sourceFile.originalName,
          mimeType: sourceFile.mimeType,
          sizeBytes: sourceFile.sizeBytes,
        }
      : null,
    sampleFile: sampleFile
      ? {
          id: sampleFile.id,
          originalName: sampleFile.originalName,
          mimeType: sampleFile.mimeType,
          sizeBytes: sampleFile.sizeBytes,
        }
      : null,
    sampleDownloadUrl: hasPreview ? `/api/catalog/datasets/${encodeURIComponent(dataset.slug)}/sample` : null,
  };
}

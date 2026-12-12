import { datasetOffer } from "../../lib/dataset-pricing.js";

export function toDatasetCard(dataset) {
  const file = dataset.sampleFile || dataset.sourceFile;
  return {
    slug: dataset.slug,
    title: dataset.title,
    description: dataset.description,
    country: dataset.country, industry: dataset.industry, audience: dataset.audience,
    verifiedAt: dataset.verifiedAt, sampleColumns: dataset.sampleColumns || [],
    publishedAt: dataset.publishedAt,
    sampleBytes: dataset.sampleFile?.sizeBytes ?? null,
    fileExt: file?.originalName.split(".").pop()?.toUpperCase() || "",
    sampleUrl: dataset.sampleDownloadUrl,
    sampleRows: dataset.sampleFile && dataset.hasPreview ? dataset.version?.rowCount : null,
    fields: dataset.version?.columnCount,
    readyQuantity: dataset.readyQuantity,
    ...datasetOffer(dataset),
  };
}

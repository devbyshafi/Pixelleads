import { NextResponse } from "next/server";

import { listPublishedDatasets } from "@/server/catalog/service.mjs";

function mapLegacyDataset(dataset) {
  return {
    id: dataset.id,
    slug: dataset.slug,
    title: dataset.title,
    description: dataset.description,
    subtitle: dataset.subtitle,
    tags: dataset.tags || [],
    fileName: dataset.sourceFile?.originalName || dataset.sampleFile?.originalName || "dataset",
    fileExt:
      (dataset.sampleFile?.originalName || dataset.sourceFile?.originalName || "xlsx").split(".").pop()?.toUpperCase() ||
      "XLSX",
    fileSize: dataset.sourceFile?.sizeBytes || dataset.sampleFile?.sizeBytes || null,
    updatedAt: dataset.version?.createdAt || dataset.publishedAt,
    priceAmount: dataset.price?.amount ?? null,
    currency: dataset.price?.currency || "USD",
    sampleUrl: dataset.sampleDownloadUrl,
  };
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const limit = Number(searchParams.get("limit") || "24");
  const q = searchParams.get("q") || "";
  const datasets = await listPublishedDatasets({ query: q, limit, includePreview: false });
  return NextResponse.json(datasets.map(mapLegacyDataset));
}

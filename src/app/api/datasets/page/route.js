export const runtime = "nodejs";

import { NextResponse } from "next/server";

import { getPublishedDatasetBySlug, getPublishedDatasetPage } from "@/server/catalog/service.mjs";

function toLegacyDetail(dataset) {
  return {
    id: dataset.id,
    slug: dataset.slug,
    title: dataset.title,
    subtitle: dataset.subtitle,
    description_md: dataset.description || "",
    description: dataset.description || "",
    tags: dataset.tags || [],
    price_bdtt: dataset.price?.amount ?? null,
    price_bdt: dataset.price?.amount ?? null,
    price: dataset.price?.amount ?? null,
    currency: dataset.price?.currency || "USD",
    last_updated: dataset.version?.createdAt || dataset.publishedAt,
    row_count: dataset.preview?.rowCount || dataset.version?.rowCount || null,
    column_count: dataset.preview?.columnCount || dataset.version?.columnCount || null,
    preview_rows: dataset.preview?.rows || [],
    sample_columns: dataset.preview?.columns || [],
    sample_url: dataset.sampleDownloadUrl,
    file_name: dataset.sourceFile?.originalName || dataset.sampleFile?.originalName || "dataset",
  };
}

function toLegacyList(dataset) {
  return {
    id: dataset.id,
    slug: dataset.slug,
    title: dataset.title,
    subtitle: dataset.subtitle,
    tags: dataset.tags || [],
    price_bdtt: dataset.price?.amount ?? null,
    currency: dataset.price?.currency || "USD",
    last_updated: dataset.version?.createdAt || dataset.publishedAt,
    row_count: dataset.preview?.rowCount || dataset.version?.rowCount || null,
    column_count: dataset.preview?.columnCount || dataset.version?.columnCount || null,
  };
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const slug = (searchParams.get("slug") || "").trim();
  const page = Math.max(1, Number.parseInt(searchParams.get("page"), 10) || 1);
  const pageSize = Math.min(50, Math.max(1, Number.parseInt(searchParams.get("pageSize"), 10) || 9));

  if (slug) {
    const dataset = await getPublishedDatasetBySlug(slug);
    return NextResponse.json({
      ok: true,
      dataset: dataset ? toLegacyDetail(dataset) : null,
    });
  }

  const { datasets, total, totalPages } = await getPublishedDatasetPage({
    page, pageSize,
  });
  return NextResponse.json({
    ok: true,
    page,
    pageSize,
    total,
    totalPages,
    datasets: page <= totalPages ? datasets.map(toLegacyList) : [],
  });
}

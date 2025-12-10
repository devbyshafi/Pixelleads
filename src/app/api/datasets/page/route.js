// src/app/api/datasets/page/route.js
export const runtime = "nodejs";

import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

// Folder where you upload your sample Excel/CSV files
const SAMPLE_DIR = path.join(process.cwd(), "public", "uploads", "sample");

// Optional: per-slug metadata (fill later if you want)
const DATASET_META = {
  // Example:
  // "afghanistan": {
  //   title: "Afghanistan Consumer Leads",
  //   subtitle: "Phone + email contacts from Afghanistan.",
  //   tags: ["Afghanistan", "Consumers"],
  //   price_bdtt: 2900,
  //   row_count: 5000,
  //   column_count: 15,
  // },
};

// Convert file name to slug: "Afghanistan-sample.xlsx" → "afghanistan"
function slugFromFilename(fileName) {
  const withoutExt = fileName.replace(/\.[^/.]+$/, "");
  return withoutExt
    .replace(/-sample$/i, "")
    .replace(/_sample$/i, "")
    .toLowerCase();
}

// Build a dataset object from a file
function fileToDataset(fileName) {
  const fullPath = path.join(SAMPLE_DIR, fileName);
  const stats = fs.statSync(fullPath);
  const slug = slugFromFilename(fileName);

  const meta = DATASET_META[slug] || {};
  const title =
    meta.title ||
    fileName
      .replace(/\.[^/.]+$/, "")
      .replace(/[-_]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  const subtitle = meta.subtitle || "";
  const tags = meta.tags || [];

  const price_bdtt =
    typeof meta.price_bdtt === "number" ? meta.price_bdtt : null;

  return {
    id: `fs-${slug}`,
    slug,
    title,
    subtitle,
    tags,
    cover: null,
    price_bdtt,
    currency: price_bdtt ? "BDT" : null,
    last_updated: stats.mtime.toISOString(),
    row_count:
      typeof meta.row_count === "number" ? meta.row_count : null,
    column_count:
      typeof meta.column_count === "number" ? meta.column_count : null,

    // For now we keep these empty; you can enrich later if you want
    sample_columns: [],
    preview_rows: [],
    description_md: meta.description_md || "",
    coverage_md: meta.coverage_md || "",
    delivery_md: meta.delivery_md || "",
    faq: meta.faq || [],
  };
}

// List all datasets (paginated)
function listDatasets({ page = 1, pageSize = 9 }) {
  let files;
  try {
    files = fs
      .readdirSync(SAMPLE_DIR, { withFileTypes: true })
      .filter(
        (d) =>
          d.isFile() &&
          /\.(xlsx?|csv)$/i.test(d.name)
      )
      .map((d) => d.name);
  } catch (err) {
    console.error("Error reading SAMPLE_DIR:", err);
    return {
      ok: false,
      page,
      pageSize,
      total: 0,
      totalPages: 0,
      datasets: [],
      error: "Sample directory not found or unreadable",
    };
  }

  const items = files
    .map(fileToDataset)
    .sort(
      (a, b) =>
        new Date(b.last_updated).getTime() -
        new Date(a.last_updated).getTime()
    );

  const total = items.length;
  const totalPages = Math.max(
    1,
    Math.ceil(total / pageSize)
  );
  const start = (page - 1) * pageSize;
  const end = start + pageSize;

  return {
    ok: true,
    page,
    pageSize,
    total,
    totalPages,
    datasets: items.slice(start, end),
  };
}

// Single dataset by slug
function getDatasetBySlug(slug) {
  let files;
  try {
    files = fs
      .readdirSync(SAMPLE_DIR, { withFileTypes: true })
      .filter(
        (d) =>
          d.isFile() &&
          /\.(xlsx?|csv)$/i.test(d.name)
      )
      .map((d) => d.name);
  } catch (err) {
    console.error("Error reading SAMPLE_DIR for slug:", err);
    return null;
  }

  for (const file of files) {
    const fileSlug = slugFromFilename(file);
    if (fileSlug === slug) {
      return fileToDataset(file);
    }
  }

  return null;
}

// GET /api/datasets/page
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const pageRaw = searchParams.get("page") || "1";
    const pageSizeRaw = searchParams.get("pageSize") || "9";
    const slugParam = searchParams.get("slug");
    const slug = slugParam ? slugParam.trim().toLowerCase() : null;

    const page = Math.max(
      1,
      parseInt(pageRaw, 10) || 1
    );
    const pageSize = Math.min(
      50,
      Math.max(
        1,
        parseInt(pageSizeRaw, 10) || 9
      )
    );

    // Detail view: ?slug=bangladesh
    if (slug) {
      const dataset = getDatasetBySlug(slug);
      return NextResponse.json({
        ok: true,
        dataset: dataset || null,
      });
    }

    // Listing view
    const result = listDatasets({ page, pageSize });
    return NextResponse.json(result);
  } catch (err) {
    console.error("datasets/page GET error:", err);
    return NextResponse.json(
      { ok: false, error: "Server error" },
      { status: 500 }
    );
  }
}

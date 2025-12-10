// app/api/datasets/page/route.js
export const runtime = "nodejs";

import { NextResponse } from "next/server";

// If/when you switch to real DB:
//   - npm i pg
//   - uncomment imports + pool below and fill SQL in fetchFromDB()
/*
import { Pool } from "pg";
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});
*/

const USE_MOCK = String(process.env.MOCK_DATASETS || "1") === "1";

// -----------------------------
// Utility: build a consistent dataset object
// -----------------------------
function buildMockDataset(index = 1) {
  const slug = `sample-dataset-${index}`;
  const title = index === 1
    ? "Malaysia Tech Startups — Enriched B2B Leads"
    : `Sample Dataset ${index} — Region & Industry Mix`;
  const subtitle = index === 1
    ? "Emails, phones, industries, headcount, city — clean & deduped"
    : "Curated contacts with company metadata and light enrichment";
  const tags = index === 1
    ? ["B2B", "Technology", "Malaysia", "Enriched"]
    : ["B2B", "Mixed", "APAC", "Curated"];

  const preview_rows = [
    {
      company: "AlphaSoft Sdn Bhd",
      contact_name: "Nurul A.",
      title: "IT Manager",
      email: "nurul@alphasoft.my",
      phone: "+60 12-345 6789",
      industry: "Software",
      employees: 58,
      city: "Kuala Lumpur",
      website: "alphasoft.my",
      source: "public+curated",
    },
    {
      company: "BetaCloud PLT",
      contact_name: "Azim R.",
      title: "CTO",
      email: "azim@betacloud.my",
      phone: "+60 17-222 3344",
      industry: "Cloud",
      employees: 23,
      city: "Penang",
      website: "betacloud.my",
      source: "public+curated",
    },
    {
      company: "NanoPay Sdn Bhd",
      contact_name: "Aisha M.",
      title: "Head of Ops",
      email: "aisha@nanopay.my",
      phone: "+60 11-9000 1122",
      industry: "Fintech",
      employees: 71,
      city: "Johor Bahru",
      website: "nanopay.my",
      source: "public+curated",
    },
  ];

  const sample_columns = [
    { key: "company", type: "string", example: "AlphaSoft Sdn Bhd" },
    { key: "contact_name", type: "string", example: "Nurul A." },
    { key: "title", type: "string", example: "IT Manager" },
    { key: "email", type: "string", example: "nurul@alphasoft.my" },
    { key: "phone", type: "string", example: "+60 12-345 6789" },
    { key: "industry", type: "string", example: "Software" },
    { key: "employees", type: "number", example: 58 },
    { key: "city", type: "string", example: "Kuala Lumpur" },
    { key: "website", type: "string", example: "alphasoft.my" },
    { key: "source", type: "string", example: "public+curated" },
  ];

  return {
    id: `mock-${slug}`,
    slug,
    title,
    subtitle,
    tags,
    cover: null, // keep null to avoid 404 — your page shows a gradient fallback
    price_bdtt: 3500,
    currency: "BDT",
    last_updated: new Date().toISOString(),
    row_count: 12500 + index * 137,
    column_count: 14,
    sample_columns,
    preview_rows,
    description_md: `
**What you get**
- Clean, deduplicated leads with basic verification
- Company metadata (industry, headcount, city, website)
- CSV & XLSX formats

**Best for**
Outbound, audience building, TAM.
`.trim(),
    coverage_md: `
- **Geography:** APAC focus; Malaysia-heavy in v${index}
- **Industries:** Tech, Cloud, Fintech, Agencies
- **Freshness:** Updated weekly (mock)
`.trim(),
    delivery_md: `
- **Formats:** CSV (UTF-8), XLSX
- **Custom:** Add LinkedIn/Facebook/category tags on request
`.trim(),
    faq: [
      { q: "Is this unique?", a: "We curate & enrich it; overlaps may exist with public sources but verification and structure are ours." },
      { q: "How fresh?", a: "Mock: weekly. In prod we timestamp and prune bounces." },
    ],
  };
}

function mockList(total = 15) {
  const arr = Array.from({ length: total }, (_, i) => buildMockDataset(i + 1));
  return arr;
}

// -----------------------------
// MOCK fetcher
// -----------------------------
async function fetchFromMock({ page = 1, pageSize = 9, sort = "newest", slug }) {
  const all = mockList();

  if (slug) {
    const one = all.find((d) => d.slug === slug);
    return { ok: true, dataset: one || null };
  }

  // sort newest/rows/price etc. (mock logic)
  const sorted = [...all].sort((a, b) => {
    if (sort === "rows-desc") return (b.row_count || 0) - (a.row_count || 0);
    if (sort === "rows-asc") return (a.row_count || 0) - (b.row_count || 0);
    if (sort === "price-asc") return (a.price_bdtt || 0) - (b.price_bdtt || 0);
    if (sort === "price-desc") return (b.price_bdtt || 0) - (a.price_bdtt || 0);
    // default newest (by last_updated)
    return new Date(b.last_updated) - new Date(a.last_updated);
  });

  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const pageItems = sorted.slice(start, end);

  return {
    ok: true,
    page,
    pageSize,
    total: sorted.length,
    totalPages: Math.ceil(sorted.length / pageSize),
    datasets: pageItems,
  };
}

// -----------------------------
// DB fetcher (stub — fill when MOOK_DATASETS=0)
// -----------------------------
async function fetchFromDB({ page = 1, pageSize = 9, sort = "newest", slug }) {
  // NOTE: write SQL to your real schema from 001_init.sql.
  // Below is a robust outline you can adapt.

  // if (slug) {
  //   const { rows } = await pool.query(
  //     `
  //       SELECT d.*
  //       FROM datasets d
  //       WHERE d.slug = $1
  //       LIMIT 1
  //     `,
  //     [slug]
  //   );
  //   if (!rows.length) return { ok: true, dataset: null };
  //
  //   const dataset = rows[0];
  //
  //   // Optionally pull sample columns / preview rows if you store them:
  //   // const cols = await pool.query("SELECT key, type, example FROM dataset_columns WHERE dataset_id=$1 ORDER BY position", [dataset.id]);
  //   // const preview = await pool.query("SELECT row_json FROM dataset_preview WHERE dataset_id=$1 ORDER BY idx LIMIT 10", [dataset.id]);
  //   // dataset.sample_columns = cols.rows;
  //   // dataset.preview_rows = preview.rows.map(r => r.row_json);
  //
  //   return { ok: true, dataset };
  // }

  // // Listing:
  // const sorter = {
  //   "newest": "d.last_updated DESC NULLS LAST",
  //   "rows-desc": "d.row_count DESC NULLS LAST",
  //   "rows-asc": "d.row_count ASC NULLS FIRST",
  //   "price-asc": "d.price_bdtt ASC NULLS FIRST",
  //   "price-desc": "d.price_bdtt DESC NULLS LAST",
  // }[sort] || "d.last_updated DESC NULLS LAST";
  //
  // const { rows: countRows } = await pool.query(`SELECT COUNT(*)::int AS n FROM datasets d`);
  // const total = countRows[0]?.n || 0;
  // const totalPages = Math.max(1, Math.ceil(total / pageSize));
  // const offset = (page - 1) * pageSize;
  //
  // const { rows: items } = await pool.query(
  //   `
  //     SELECT d.*
  //     FROM datasets d
  //     ORDER BY ${sorter}
  //     LIMIT $1 OFFSET $2
  //   `,
  //   [pageSize, offset]
  // );
  //
  // return {
  //   ok: true,
  //   page, pageSize, total, totalPages,
  //   datasets: items,
  // };

  // Temporary (until you wire SQL):
  return fetchFromMock({ page, pageSize, sort, slug });
}

// -----------------------------
// GET handler
// -----------------------------
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);

    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const pageSize = Math.min(50, Math.max(1, parseInt(searchParams.get("pageSize") || "9", 10)));
    const sort = (searchParams.get("sort") || "newest").toLowerCase();
    const slug = searchParams.get("slug")?.trim() || null;
    const format = (searchParams.get("format") || "json").toLowerCase();

    const result = USE_MOCK
      ? await fetchFromMock({ page, pageSize, sort, slug })
      : await fetchFromDB({ page, pageSize, sort, slug });

    // Support the detail page’s expectation:
    // - If slug is present -> return { dataset }
    // - Else -> return { datasets, page, total, ... }
    if (slug) {
      return NextResponse.json({ ok: true, dataset: result?.dataset || null });
    }

    // Optional raw JSON view (for quick debug)
    if (format === "json") {
      return NextResponse.json(result);
    }

    return NextResponse.json(result);
  } catch (err) {
    console.error("datasets/page GET error:", err);
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}

/* app/datasets/page.jsx */
/* eslint-disable @next/next/no-img-element */
import React from "react";
import Link from "next/link";
import fs from "fs";
import path from "path";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";
import DatasetGridClient from "./DatasetGridClient";

// ---------- Config ----------

const SAMPLE_DIR = path.join(process.cwd(), "public", "uploads", "sample");

// Optional: per-slug metadata (title, tags, price, etc.)
const DATASET_META = {
  // Example, customize or add more:
  "sample-dataset-1": {
    title: "Malaysia Tech Startups — Enriched B2B Leads",
    description:
      "Emails, phones, industries, headcount and city for Malaysian tech startups.",
    tags: ["Malaysia", "B2B", "Technology"],
    priceAmount: 35, // USD
    currency: "USD",
  },
  // Add more entries keyed by slug if you want custom metadata
  // "usa-ecommerce": { ... },
};

// ---------- Icons ----------

const IconPrice = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...p}>
    <path
      d="M12 1v22M7 6h8a4 4 0 0 1 0 8H9a4 4 0 0 0 0 8h8"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

const IconDownload = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...p}>
    <path
      d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

const IconTag = (p) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...p}>
    <path
      d="M20 12l-8 8-9-9V3h8z"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinejoin="round"
    />
    <circle cx="7" cy="7" r="1.5" fill="currentColor" />
  </svg>
);

const IconClock = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...p}>
    <circle
      cx="12"
      cy="12"
      r="9"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
    <path
      d="M12 7v5l3 2"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

const IconSearch = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" {...p}>
    <circle
      cx="11"
      cy="11"
      r="6"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
    <path
      d="M16 16l4 4"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

// ---------- Helpers ----------

// filename → slug (Afghanistan-sample.xlsx → afghanistan)
function slugFromFilename(fileName) {
  const withoutExt = fileName.replace(/\.[^/.]+$/, "");
  const cleaned = withoutExt
    .replace(/-sample$/i, "")
    .replace(/_sample$/i, "")
    .toLowerCase();
  return cleaned;
}

// slug → Human-readable title if no meta
function titleFromSlug(slug) {
  return slug
    .split(/[-_]+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

// Simple auto-tags so tags are never empty
function autoTagsFromSlugAndTitle(slug, title) {
  const tags = new Set();

  // Country-ish guesses
  if (/usa|united-states|us\b/i.test(slug)) tags.add("USA");
  if (/uk|united-kingdom|britain|england/i.test(slug)) tags.add("UK");
  if (/uae|dubai|abu-dhabi/i.test(slug)) tags.add("UAE");
  if (/malaysia|kuala-lumpur/i.test(slug)) tags.add("Malaysia");
  if (/bangladesh|dhaka/i.test(slug)) tags.add("Bangladesh");
  if (/india|delhi|mumbai/i.test(slug)) tags.add("India");

  // Type / vertical guesses
  if (/real[- ]?estate|property/i.test(slug + " " + title)) {
    tags.add("Real Estate");
  }
  if (/ecom|e-?commerce|shopify|store/i.test(slug + " " + title)) {
    tags.add("Ecommerce");
  }
  if (/b2b/i.test(slug + " " + title)) tags.add("B2B");
  if (/b2c/i.test(slug + " " + title)) tags.add("B2C");
  if (/saas/i.test(slug + " " + title)) tags.add("SaaS");
  if (/investor|fund|vc|angel/i.test(slug + " " + title)) {
    tags.add("Investors");
  }

  // Fallback: first word of title as a tag (so dropdown is never empty)
  const firstWord = title.split(" ")[0];
  if (firstWord) tags.add(firstWord);

  return Array.from(tags);
}

function formatPrice(amount, currency) {
  if (typeof amount !== "number") return "Contact";
  const curr = (currency || "USD").toUpperCase();

  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: curr,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${amount} ${curr}`;
  }
}

function timeAgo(date) {
  if (!date) return "";
  try {
    const diff = Date.now() - date.getTime();
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (d <= 0) return "today";
    if (d === 1) return "1 day ago";
    if (d < 30) return `${d} days ago`;
    const m = Math.floor(d / 30);
    return m === 1 ? "1 month ago" : `${m} months ago`;
  } catch {
    return "";
  }
}

function formatFileSize(bytes) {
  if (!bytes || Number.isNaN(bytes)) return "N/A";
  const mb = bytes / 1_000_000;
  if (mb >= 1) return `${mb.toFixed(mb >= 10 ? 0 : 1)} MB`;
  const kb = bytes / 1_000;
  return `${kb.toFixed(kb >= 10 ? 0 : 1)} KB`;
}

// ---------- Read files from sample folder ----------

async function getDatasetFiles() {
  let files = [];
  try {
    files = await fs.promises.readdir(SAMPLE_DIR);
  } catch {
    return [];
  }

  const valid = files.filter((f) => /\.(xlsx?|csv)$/i.test(f));

  const items = await Promise.all(
    valid.map(async (fileName) => {
      const slug = slugFromFilename(fileName);
      const sampleUrl = `/uploads/sample/${encodeURIComponent(fileName)}`;

      let stats = null;
      try {
        stats = await fs.promises.stat(path.join(SAMPLE_DIR, fileName));
      } catch {
        // ignore
      }

      const autoTitle = titleFromSlug(slug);
      const meta = DATASET_META[slug] || {};

      const title = meta.title || autoTitle;
      const description = meta.description || "";
      const baseTags =
        Array.isArray(meta.tags) && meta.tags.length > 0
          ? meta.tags
          : autoTagsFromSlugAndTitle(slug, title);

      return {
        slug,
        fileName,
        sampleUrl,
        title,
        description,
        tags: baseTags,
        priceAmount: meta.priceAmount,
        currency: meta.currency || "USD",
        updatedAt: stats?.mtime || null,
        fileExt:
          path.extname(fileName).replace(".", "").toUpperCase() || "XLSX",
        fileSize: stats?.size || null,
      };
    })
  );

  // Newest files first by default
  items.sort((a, b) => {
    const ta = a.updatedAt ? a.updatedAt.getTime() : 0;
    const tb = b.updatedAt ? b.updatedAt.getTime() : 0;
    return tb - ta;
  });

  return items;
}

// ---------- SEO ----------

export const metadata = {
  title: "Datasets — Pixelleads",
  description:
    "Browse Pixelleads datasets. Filter, sort, and search by keyword to find the exact leads you need.",
};

// ---------- Page (Server Component) ----------

export default async function DatasetsPage(props) {
  const pageSize = 20;

  // Next.js 15: searchParams is a Promise<ReadonlyURLSearchParams>
  const sp = props?.searchParams ? await props.searchParams : null;

  const getParam = (key, fallback = "") => {
    if (!sp) return fallback;
    if (typeof sp.get === "function") {
      return sp.get(key) ?? fallback;
    }
    // Fallback for older style objects (just in case)
    const v = sp[key];
    if (Array.isArray(v)) return v[0] ?? fallback;
    return v ?? fallback;
  };

  const rawQuery = getParam("q", "");
  const rawSort = getParam("sort", "recent");
  const rawTag = getParam("tag", "");
  const rawPage = getParam("page", "1");

  const query =
    typeof rawQuery === "string" ? rawQuery.trim().slice(0, 100) : "";
  const sort =
    typeof rawSort === "string" && rawSort.trim() ? rawSort.trim() : "recent";
  const tag = typeof rawTag === "string" ? rawTag.trim().slice(0, 100) : "";

  let currentPage = parseInt(
    typeof rawPage === "string" && rawPage.trim() ? rawPage : "1",
    10
  );
  if (isNaN(currentPage) || currentPage < 1) currentPage = 1;

  const allDatasets = await getDatasetFiles();
  const total = allDatasets.length;

  // Collect all tags for filter dropdown
  const tagSet = new Set();
  for (const ds of allDatasets) {
    (ds.tags || []).forEach((t) => {
      if (t && typeof t === "string") tagSet.add(t);
    });
  }
  const allTags = Array.from(tagSet).sort((a, b) =>
    a.localeCompare(b, "en", { sensitivity: "base" })
  );

  // ---------- Filter by search keyword ----------
  let filtered = allDatasets;

  if (query) {
    const q = query.toLowerCase();
    filtered = filtered.filter((ds) => {
      const inTitle = ds.title.toLowerCase().includes(q);
      const inDesc = (ds.description || "").toLowerCase().includes(q);
      const inSlug = ds.slug.toLowerCase().includes(q);
      const inFile = ds.fileName.toLowerCase().includes(q);
      const inTags = (ds.tags || []).some((t) => t.toLowerCase().includes(q));
      return inTitle || inDesc || inSlug || inFile || inTags;
    });
  }

  // ---------- Filter by tag ----------
  if (tag) {
    filtered = filtered.filter((ds) =>
      (ds.tags || []).some((t) => t.toLowerCase() === tag.toLowerCase())
    );
  }

  // ---------- Sorting ----------
  filtered = [...filtered]; // shallow copy before sort

  filtered.sort((a, b) => {
    const priceA = typeof a.priceAmount === "number" ? a.priceAmount : null;
    const priceB = typeof b.priceAmount === "number" ? b.priceAmount : null;
    const timeA = a.updatedAt ? a.updatedAt.getTime() : 0;
    const timeB = b.updatedAt ? b.updatedAt.getTime() : 0;

    switch (sort) {
      case "oldest":
        return timeA - timeB; // oldest first
      case "price-asc":
        if (priceA == null && priceB == null) return 0;
        if (priceA == null) return 1;
        if (priceB == null) return -1;
        return priceA - priceB;
      case "price-desc":
        if (priceA == null && priceB == null) return 0;
        if (priceA == null) return 1;
        if (priceB == null) return -1;
        return priceB - priceA;
      case "name":
        return a.title.localeCompare(b.title, "en", {
          sensitivity: "base",
        });
      case "recent":
      default:
        return timeB - timeA; // newest first
    }
  });

  const filteredTotal = filtered.length;
  const totalPages = Math.max(1, Math.ceil(filteredTotal / pageSize));

  if (currentPage > totalPages) currentPage = totalPages;

  const startIndex = (currentPage - 1) * pageSize;
  const pageItems = filtered.slice(startIndex, startIndex + pageSize);
  const clientItems = pageItems.map((ds) => ({
    ...ds,
    updatedLabel: ds.updatedAt ? timeAgo(ds.updatedAt) : "—",
    fileSizeLabel: formatFileSize(ds.fileSize),
    priceLabel: formatPrice(ds.priceAmount, ds.currency),
  }));

  const makePageHref = (p) => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (sort && sort !== "recent") params.set("sort", sort);
    if (tag) params.set("tag", tag);
    if (p > 1) params.set("page", String(p));
    const qs = params.toString();
    return qs ? `/datasets?${qs}` : "/datasets";
  };

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors">
      <Navbar />

      <div className="lg:grid lg:grid-cols-[240px_1fr]">
        <Sidebar />

        <div className="w-full">
          {/* Header + search + filters */}
          <section className="max-w-8xl mx-auto px-6 md:px-10 pt-6 md:pt-8 pb-4">
            <div className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-8 transition-colors space-y-5">
              <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                <div>
                  <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
                    PixelLeads <span className="text-teal-400">Datasets</span>
                  </h1>
                  <p className="mt-1 text-sm text-[color:var(--muted)] max-w-xl">
                    Search by{" "}
                    <span className="font-medium">
                      country, niche, platform, or any keyword
                    </span>{" "}
                    (e.g. &quot;Dubai real estate&quot;, &quot;Shopify
                    stores&quot;, &quot;WhatsApp leads&quot;).
                  </p>
                </div>
                <div className="text-xs text-[color:var(--muted)] mt-2 md:mt-0 text-right">
                  <p>
                    Total datasets: <strong>{total}</strong>
                  </p>
                  <p>
                    Showing{" "}
                    <strong>
                      {pageItems.length} of {filteredTotal}
                    </strong>{" "}
                    {query && (
                      <>
                        results for{" "}
                        <span className="italic">&quot;{query}&quot;</span>
                      </>
                    )}
                    {tag && !query && (
                      <>
                        results tagged{" "}
                        <span className="italic">&quot;{tag}&quot;</span>
                      </>
                    )}
                  </p>
                </div>
              </div>

              {/* Search + Filters form */}
              <div className="mt-2">
                <form method="GET" className="space-y-3">
                  {/* Search row */}
                  <div className="flex flex-col gap-3 md:flex-row md:items-center">
                    <div className="relative flex-1">
                      <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-[color:var(--muted)]">
                        <IconSearch />
                      </span>
                      <input
                        type="text"
                        name="q"
                        defaultValue={query}
                        placeholder="Search by country (USA), city (Dubai), industry (Fintech), platform (Shopify), etc."
                        className="w-full rounded-xl border border-[color:var(--card-border)] bg-white dark:bg-[color:var(--bg)]/70
                       px-9 pr-10 py-2.5 text-sm outline-none focus:ring-2 focus:ring-teal-400/60 focus:border-teal-400/60"
                      />
                      {query && (
                        <a
                          href="/datasets"
                          className="absolute inset-y-0 right-3 flex items-center text-xs text-[color:var(--muted)] hover:text-[color:var(--foreground)]"
                          aria-label="Clear search"
                        >
                          ✕
                        </a>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold bg-[color:var(--brand-primary)] text-white hover:bg-[color:var(--brand-primary-hover)] md:w-auto"
                    >
                      <IconSearch className="mr-1" />
                      Apply filters
                    </button>
                  </div>

                  {/* Small helper text for keywords */}
                  <p className="text-[11px] text-[color:var(--muted)]">
                    Tip: combine 2–3 words like{" "}
                    <span className="font-medium">
                      &quot;UK dentists&quot;, &quot;UAE real estate
                      investors&quot; or &quot;Malaysia SaaS founders&quot;
                    </span>{" "}
                    for more precise results.
                  </p>

                  {/* Filters row */}
                  <div className="flex flex-wrap gap-3 items-center text-xs">
                    <span className="text-[color:var(--muted)] mr-1">
                      Filters:
                    </span>

                    {/* Tag filter */}
                    <div className="flex items-center gap-2">
                      <span className="text-[color:var(--muted)]">Tag</span>
                      <select
                        name="tag"
                        defaultValue={tag || ""}
                        className="rounded-xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] text-[color:var(--text)] px-3 py-1.5 text-xs outline-none focus:ring-2 focus:ring-teal-400/60 focus:border-teal-400/60 shadow-sm"
                        style={{
                          backgroundColor: "var(--card-bg)",
                          color: "var(--text)",
                        }}
                      >
                        <option value="">All tags</option>
                        {allTags.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Sort filter */}
                    <div className="flex items-center gap-2">
                      <span className="text-[color:var(--muted)]">Sort by</span>
                      <select
                        name="sort"
                        defaultValue={sort || "recent"}
                        className="rounded-xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] text-[color:var(--text)] px-3 py-1.5 text-xs outline-none focus:ring-2 focus:ring-teal-400/60 focus:border-teal-400/60 shadow-sm"
                        style={{
                          backgroundColor: "var(--card-bg)",
                          color: "var(--text)",
                        }}
                      >
                        <option value="recent">Newest first</option>
                        <option value="oldest">Oldest first</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                        <option value="name">Name A → Z</option>
                      </select>
                    </div>

                    <span className="text-[10px] text-[color:var(--muted)]">
                      Change tag/sort, then click &quot;Apply filters&quot;.
                    </span>
                  </div>

                  {/* Quick keyword chips */}
                  <div className="mt-1 flex flex-wrap gap-2 text-xs">
                    <span className="text-[color:var(--muted)] mr-1">
                      Quick keywords:
                    </span>
                    {[
                      "USA ecommerce",
                      "UK dentists",
                      "Dubai real estate",
                      "Malaysia SaaS",
                      "Shopify stores",
                      "WhatsApp leads",
                    ].map((label) => {
                      const params = new URLSearchParams();
                      params.set("q", label);
                      const href = `/datasets?${params.toString()}`;
                      return (
                        <Link
                          key={label}
                          href={href}
                          className="inline-flex items-center rounded-full border border-[color:var(--card-border)] px-3 py-1 bg-[color:var(--bg)]/40 hover:bg-[color:var(--bg)]/80"
                        >
                          {label}
                        </Link>
                      );
                    })}
                  </div>
                </form>
              </div>
            </div>
          </section>

          {/* Grid of cards */}
          <section className="max-w-8xl mx-auto px-6 md:px-10 pb-24">
            <DatasetGridClient items={clientItems} />

            {/* Pagination */}
            {totalPages > 1 && (
              <nav className="mt-10 mb-4 flex items-center justify-center gap-2 text-sm">
                <Link
                  href={makePageHref(Math.max(1, currentPage - 1))}
                  className={`px-3 py-1 rounded border ${
                    currentPage === 1
                      ? "opacity-40 pointer-events-none"
                      : "hover:bg-[color:var(--muted,#f3f4f6)] dark:hover:bg-white/10"
                  }`}
                >
                  Prev
                </Link>

                {Array.from({ length: totalPages }).map((_, i) => {
                  const p = i + 1;
                  const isActive = p === currentPage;
                  return (
                    <Link
                      key={p}
                      href={makePageHref(p)}
                      className={`px-3 py-1 rounded border ${
                        isActive
                          ? "bg-[color:var(--foreground,#111)] text-white"
                          : "hover:bg-[color:var(--muted,#f3f4f6)] dark:hover:bg-white/10"
                      }`}
                    >
                      {p}
                    </Link>
                  );
                })}

                <Link
                  href={makePageHref(Math.min(totalPages, currentPage + 1))}
                  className={`px-3 py-1 rounded border ${
                    currentPage === totalPages
                      ? "opacity-40 pointer-events-none"
                      : "hover:bg-[color:var(--muted,#f3f4f6)] dark:hover:bg-white/10"
                  }`}
                >
                  Next
                </Link>
              </nav>
            )}
          </section>

          <div className="h-10 md:h-0" />
        </div>
      </div>

      <Footer />
    </main>
  );
}

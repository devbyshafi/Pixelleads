/* app/datasets/[slug]/page.jsx */
/* eslint-disable @next/next/no-img-element */
import React from "react";
import Link from "next/link";
import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";
import DatasetPreviewTable from "../../components/DatasetPreviewTable";
import { DATASET_META } from "@/lib/datasets";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Sidebar from "../../components/Sidebar";

// ---------- Config ----------

const SAMPLE_DIR = path.join(process.cwd(), "public", "uploads", "sample");

// ---------- Icons ----------

const IconBack = (props) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" {...props}>
    <path
      d="M15 19l-7-7 7-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    />
  </svg>
);

const IconRows = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...p}>
    <path
      d="M3 5h18M3 12h18M3 19h18"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

const IconCols = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...p}>
    <path
      d="M5 3v18M12 3v18M19 3v18"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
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

// ---------- Helpers ----------

function slugFromFilename(fileName) {
  const withoutExt = fileName.replace(/\.[^/.]+$/, "");
  const cleaned = withoutExt
    .replace(/-sample$/i, "")
    .replace(/_sample$/i, "")
    .toLowerCase();
  return cleaned;
}

function titleFromSlug(slug) {
  return slug
    .split(/[-_]+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function formatUSD(n) {
  if (typeof n !== "number") return "Contact";
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(n);
  } catch {
    return `$${n}`;
  }
}

function timeAgoFromDate(date) {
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

async function getFileCounts(filePath) {
  const ext = path.extname(filePath).toLowerCase();

  // CSV: quick line/column count
  if (ext === ".csv") {
    try {
      const text = await fs.promises.readFile(filePath, "utf-8");
      const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
      if (!lines.length) return { rows: null, columns: null };
      const header = lines[0];
      const columns = header.split(",").length;
      const rows = Math.max(lines.length - 1, 0);
      return { rows, columns };
    } catch {
      return { rows: null, columns: null };
    }
  }

  // XLSX: skip parsing (provide rowCount/columnCount in DATASET_META to display real numbers)
  return { rows: null, columns: null };
}

// tiny markdown-ish renderer
function Markdown({ text }) {
  if (!text) return null;
  let html = text
    .trim()
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/^- (.+)$/gm, "<li>$1</li>")
    .replace(/(<li>.*<\/li>)/gs, "<ul>$1</ul>")
    .replace(/\n/g, "<br/>");

  return (
    <div
      className="prose prose-sm max-w-none"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function Card({ title, children }) {
  return (
    <div className="rounded-2xl border border-[color:var(--card-border)] p-5 bg-[color:var(--card-bg,#fff)]">
      <h3 className="font-semibold mb-2 text-[color:var(--text,#1f2937)]">
        {title}
      </h3>
      <div className="text-sm text-[color:var(--muted,#6b7280)]">
        {children}
      </div>
    </div>
  );
}

// ---------- File-based dataset lookup ----------

async function getDatasetBySlug(slug) {
  let files = [];
  try {
    files = await fs.promises.readdir(SAMPLE_DIR);
  } catch {
    return null;
  }

  const valid = files.filter((f) => /\.(xlsx?|csv)$/i.test(f));

  let match = null;
  for (const fileName of valid) {
    const baseSlug = slugFromFilename(fileName);
    if (baseSlug === slug.toLowerCase()) {
      match = fileName;
      break;
    }
  }

  if (!match) return null;

  const filePath = path.join(SAMPLE_DIR, match);

  let stats = null;
  try {
    stats = await fs.promises.stat(filePath);
  } catch {
    // ignore
  }

  const meta = DATASET_META[slug] || {};
  const counts = await getFileCounts(filePath);

  return {
    slug,
    fileName: match,
    sampleUrl: `/uploads/sample/${encodeURIComponent(match)}`,
    fileExt: path.extname(match).replace(".", "").toUpperCase() || "XLSX",
    fileSize: stats?.size || null,

    title: meta.title || titleFromSlug(slug),
    subtitle:
      meta.subtitle ||
      "High-quality B2B leads exported from our internal collection pipeline.",
    description: meta.description || "",
    tags: meta.tags || [],

    priceAmount: meta.priceAmount,
    currency: meta.currency || "USD",
    updatedAt: stats?.mtime || null,

    rowCount: counts.rows ?? meta.rowCount ?? null,
    columnCount: counts.columns ?? meta.columnCount ?? null,

    descriptionMd:
      meta.descriptionMd ||
      (meta.description
        ? meta.description
        : "No long description has been provided yet."),
    coverageMd:
      meta.coverageMd ||
      "Coverage details coming soon. You can still use the sample file to inspect structure and columns.",
    deliveryMd:
      meta.deliveryMd ||
      "Delivered as CSV and/or XLSX via instant download and backup email after successful payment.",

    // No heavy preview parsing = avoids memory / stack issues
    sampleColumns: [],
    previewRows: [],
    faq: meta.faq || [],
  };
}

// ---------- Page ----------

export default async function DatasetPage(props) {
  // Next 15: params is a Promise-like; unwrap it
  const resolvedParams = props && props.params ? await props.params : {};
  const slug = decodeURIComponent(resolvedParams.slug || "");

  const data = await getDatasetBySlug(slug);

  if (!data) {
    notFound();
  }

  const {
    title,
    subtitle,
    tags,
    fileName,
    sampleUrl,
    fileExt,
    fileSize,
    priceAmount,
    updatedAt,
    rowCount,
    columnCount,
    descriptionMd,
    coverageMd,
    deliveryMd,
    sampleColumns,
    previewRows,
    faq,
  } = data;

  const displayColumns =
    sampleColumns && sampleColumns.length > 0
      ? sampleColumns.map((c) => c.key)
      : previewRows && previewRows.length > 0
      ? Object.keys(previewRows[0]).slice(0, 10)
      : [];

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors">
      <Navbar />

      <div className="lg:grid lg:grid-cols-[240px_1fr]">
        <Sidebar />

        <div className="w-full">
          {/* Top section: breadcrumb + hero */}
          <section className="max-w-8xl mx-auto px-6 md:px-10 pt-6 md:pt-8 pb-4">
            {/* Breadcrumb */}
            <div className="mb-4">
              <Link
                href="/datasets"
                className="inline-flex items-center gap-2 text-sm text-[color:var(--muted-foreground,#6b7280)] hover:text-[color:var(--foreground,#111)]"
              >
                <IconBack />
                Back to Datasets
              </Link>
            </div>

            {/* Hero */}
            <div className="grid md:grid-cols-[1.4fr_1fr] gap-8 items-start rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-8 transition-colors">
              <div>
                <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                  {title}
                </h1>
                {subtitle && (
                  <p className="mt-2 text-[color:var(--muted-foreground,#6b7280)]">
                    {subtitle}
                  </p>
                )}

                {/* Tags */}
                {tags && tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {tags.map((t, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs leading-5 bg-[color:var(--card,#fff)]"
                      >
                        <IconTag />
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                {/* Stats */}
                <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <IconRows className="text-[color:var(--primary,#b7d1c7)]" />
                    <div>
                      <div className="text-[color:var(--muted-foreground,#6b7280)] text-xs">
                        Rows (full dataset)
                      </div>
                      <div className="font-semibold">
                        {rowCount ? rowCount.toLocaleString() : "N/A"}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <IconCols className="text-[color:var(--primary,#b7d1c7)]" />
                    <div>
                      <div className="text-[color:var(--muted-foreground,#6b7280)] text-xs">
                        Columns
                      </div>
                      <div className="font-semibold">
                        {columnCount ?? "N/A"}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <IconClock className="text-[color:var(--primary,#b7d1c7)]" />
                    <div>
                      <div className="text-[color:var(--muted-foreground,#6b7280)] text-xs">
                        Last updated (file)
                      </div>
                      <div className="font-semibold">
                        {updatedAt ? timeAgoFromDate(updatedAt) : "—"}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <IconPrice className="text-[color:var(--primary,#b7d1c7)]" />
                    <div>
                      <div className="text-[color:var(--muted-foreground,#6b7280)] text-xs">
                        Price (USD)
                      </div>
                      <div className="font-semibold">
                        {typeof priceAmount === "number"
                          ? formatUSD(priceAmount)
                          : "Contact"}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div>
                      <div className="text-[color:var(--muted-foreground,#6b7280)] text-xs">
                        Format
                      </div>
                      <div className="font-semibold">{fileExt || "XLSX"}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div>
                      <div className="text-[color:var(--muted-foreground,#6b7280)] text-xs">
                        Sample size
                      </div>
                      <div className="font-semibold">
                        {fileSize ? formatFileSize(fileSize) : "N/A"}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Note about sample vs full */}
                <p className="mt-4 text-xs text-[color:var(--muted-foreground,#6b7280)] max-w-xl">
                  The <strong>sample file</strong> (downloadable on this page)
                  is generated from{" "}
                  <code className="px-1 py-0.5 rounded bg-slate-900/5">
                    {fileName}
                  </code>{" "}
                  and contains a small slice of the data. The{" "}
                  <strong>full dataset</strong> includes all rows and columns.
                </p>
              </div>

              {/* Actions card */}
              <aside className="rounded-2xl border border-[color:var(--card-border)] overflow-hidden bg-[color:var(--card-bg,#1f2937)] transition-colors">
                <div className="w-full h-44 bg-gradient-to-br from-emerald-200 to-indigo-200" />
                <div className="p-4 space-y-3">
                  <Link
                    href={`/checkout?slug=${encodeURIComponent(slug)}`}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-white font-semibold bg-[color:var(--brand-primary)] hover:bg-[color:var(--brand-primary-hover)]"
                  >
                    <IconDownload />
                    Buy full dataset
                  </Link>

                  <a
                    href={sampleUrl}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-semibold border border-[color:var(--card-border)] bg-[color:var(--card-bg,#1f2937)] text-[color:var(--text,#e5e7eb)] hover:bg-[color:var(--panel,#111827)] transition"
                    download
                  >
                    <IconDownload />
                    Download sample ({fileName.split(".").pop()})
                  </a>

                  <Link
                    href={`/contact?subject=${encodeURIComponent(
                      "Dataset inquiry: " + title
                    )}`}
                    className="w-full inline-flex items-center justify-center rounded-xl px-4 py-3 font-semibold border border-[color:var(--card-border)] bg-[color:var(--card-bg,#1f2937)] text-[color:var(--text,#e5e7eb)] hover:bg-[color:var(--panel,#111827)] transition"
                  >
                    Ask a question
                  </Link>

                  <p className="text-xs text-[color:var(--muted-foreground,#6b7280)]">
                    Secure delivery via download link + email. Custom filters
                    and bundles are available if you need a specific slice.
                  </p>
                </div>
              </aside>
            </div>
          </section>

          {/* Rest of content: description, preview, faq, CTA */}
          <section className="max-w-8xl mx-auto px-6 md:px-10 pb-24 space-y-10">
            {/* Description / Coverage / Delivery */}
            <div className="grid md:grid-cols-3 gap-6">
              <Card title="About this dataset">
                <Markdown text={descriptionMd} />
              </Card>
              <Card title="Coverage">
                <Markdown text={coverageMd} />
              </Card>
              <Card title="Delivery & Format">
                <Markdown text={deliveryMd} />
              </Card>
            </div>

            {/* Preview Table (real, via API) */}
            <DatasetPreviewTable
              slug={slug}
              sampleUrl={sampleUrl}
              fileName={fileName}
            />

            {/* FAQ */}
            {faq && faq.length > 0 && (
              <section>
                <h2 className="text-lg font-bold mb-4">FAQ</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {faq.map((item, i) => (
                    <div
                      key={i}
                      className="rounded-2xl border border-[color:var(--card-border)] p-4 bg-[color:var(--card-bg,#fff)]"
                    >
                      <h3 className="font-semibold text-sm mb-1 text-[color:var(--text,#1f2937)]">
                        {item.q}
                      </h3>
                      <p className="text-sm text-[color:var(--muted,#6b7280)]">
                        {item.a}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Bottom CTA */}
            <section className="mb-4">
              <div className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--panel,#f3f4f6)] p-6 md:p-8">
                <div className="grid md:grid-cols-[1.5fr_1fr] gap-6 items-center">
                  <div>
                    <h3 className="text-xl font-extrabold text-[color:var(--text,#1f2937)]">
                      Need a custom slice of this dataset?
                    </h3>
                    <p className="mt-2 text-[color:var(--muted,#6b7280)]">
                      Filter by location, industry, headcount, or tech stack. We
                      can deliver only the rows that match your ICP, with USD
                      billing.
                    </p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Link
                      href={`/contact?subject=${encodeURIComponent(
                        "Custom dataset request: " + title
                      )}`}
                      className="inline-flex items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold bg-[color:var(--brand-primary)] text-white hover:bg-[color:var(--brand-primary-hover)]"
                    >
                      Request a custom quote
                    </Link>
                    <p className="text-xs text-[color:var(--muted,#6b7280)]">
                      You can also bundle multiple datasets or schedule
                      recurring updates.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </section>

          <div className="h-10 md:h-0" />
        </div>
      </div>

      <Footer />
    </main>
  );
}

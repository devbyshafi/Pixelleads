// app/components/DatasetPreviewTable.jsx
"use client";

import { useEffect, useState } from "react";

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

const IconEye = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...p}>
    <path
      d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle
      cx="12"
      cy="12"
      r="3"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    />
  </svg>
);

function stringifyCell(v) {
  if (v === null || v === undefined) return "";
  if (typeof v === "string") return v;
  if (typeof v === "number" || typeof v === "boolean") return String(v);
  if (Array.isArray(v)) return v.join(", ");
  try {
    return JSON.stringify(v);
  } catch {
    return String(v);
  }
}

export default function DatasetPreviewTable({ slug, sampleUrl, fileName }) {
  const [columns, setColumns] = useState([]);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadedOnce, setLoadedOnce] = useState(false);
  const [error, setError] = useState("");
  const [tooBig, setTooBig] = useState(false);

  const fileExt = fileName ? fileName.split(".").pop() : "file";

  async function handleLoadPreview() {
    if (!slug || loading) return;
    try {
      setLoading(true);
      setError("");
      const res = await fetch(
        `/api/datasets/preview?slug=${encodeURIComponent(slug)}`
      );
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const json = await res.json();
      setLoadedOnce(true);
      setColumns(json.columns || []);
      setRows(json.rows || []);
      setTooBig(Boolean(json.tooBig));
      if (json.message) {
        setError(json.message);
      }
    } catch (err) {
      console.error("Preview fetch error:", err);
      setError("Preview is not available for this file yet.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <div className="flex items-end justify-between flex-wrap gap-3 mb-3">
        <div>
          <h2 className="text-lg font-bold">Preview</h2>
          <p className="text-sm text-[color:var(--muted-foreground,#6b7280)]">
            Click “Load preview” to view up to 20 rows directly from the sample
            file. For full structure, download the sample.
          </p>
          {loading && (
            <p className="mt-1 text-xs text-[color:var(--muted-foreground,#6b7280)]">
              Loading preview…
            </p>
          )}
          {error && !loading && (
            <p className="mt-1 text-xs text-red-500">{error}</p>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleLoadPreview}
            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold bg-[color:var(--brand-primary)] text-white hover:bg-[color:var(--brand-primary-hover)] disabled:opacity-60"
            disabled={loading || tooBig}
          >
            <IconEye />
            {tooBig
              ? "Preview disabled"
              : loadedOnce
              ? "Reload preview"
              : "Load preview"}
          </button>

          <a
            href={sampleUrl}
            className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm hover:bg-[color:var(--muted,#f3f4f6)]"
            download
          >
            <IconDownload /> Sample ({fileExt})
          </a>
        </div>
      </div>

      <div className="overflow-auto border border-[color:var(--card-border)] rounded-xl bg-[color:var(--card-bg,#fff)]">
        <table className="min-w-full text-sm">
          <thead className="bg-[color:var(--panel,#f9fafb)]">
            <tr>
              {(columns.length ? columns : ["example"]).map((col) => (
                <th
                  key={col}
                  className="text-left px-3 py-2 font-semibold whitespace-nowrap text-[color:var(--text,#1f2937)]"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length > 0 ? (
              rows.map((row, i) => (
                <tr
                  key={i}
                  className="odd:bg-[color:var(--card-bg,#ffffff)] even:bg-[color:var(--panel,#fcfcfc)]"
                >
                  {columns.map((col) => (
                    <td
                      key={col}
                      className="px-3 py-2 whitespace-nowrap text-[color:var(--text,#1f2937)]"
                    >
                      {stringifyCell(row[col])}
                    </td>
                  ))}
                </tr>
              ))
            ) : loadedOnce && !loading && !tooBig ? (
              <tr>
                <td
                  colSpan={columns.length || 1}
                  className="px-3 py-6 text-center text-[color:var(--muted-foreground,#6b7280)]"
                >
                  No preview rows detected in the file. Please download the
                  sample to inspect structure.
                </td>
              </tr>
            ) : !loadedOnce ? (
              <tr>
                <td
                  colSpan={columns.length || 1}
                  className="px-3 py-6 text-center text-[color:var(--muted-foreground,#6b7280)]"
                >
                  Preview not loaded yet. Click the button above to fetch a live
                  preview from the sample file.
                </td>
              </tr>
            ) : tooBig ? (
              <tr>
                <td
                  colSpan={columns.length || 1}
                  className="px-3 py-6 text-center text-[color:var(--muted-foreground,#6b7280)]"
                >
                  Preview is disabled for large files. Use the sample download
                  to inspect structure.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </section>
  );
}

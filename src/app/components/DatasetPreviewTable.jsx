"use client";

import { useEffect, useRef, useState } from "react";
import { FiDownload, FiEye, FiLock, FiArrowRight } from "react-icons/fi";

function PreviewRows({ columns, rows, expanded=false }) {
  const dialog=useRef(null);
  const viewport = useRef(null);
  const [more, setMore] = useState(false);
  useEffect(() => {
    const el = viewport.current;
    const update = () => setMore(el.scrollWidth > el.clientWidth + el.scrollLeft + 2);
    const observer = new ResizeObserver(update);
    observer.observe(el);
    observer.observe(el.querySelector("table"));
    el.addEventListener("scroll", update, { passive: true });
    return () => { observer.disconnect(); el.removeEventListener("scroll", update); };
  }, []);

  return (
    <div className="mt-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-1 text-sm">
        {!expanded&&<button type="button" className="pl-link min-h-11" onClick={()=>dialog.current?.showModal()}>Full screen ↗</button>}
        <p role="status">Showing {rows.length} example {rows.length === 1 ? "row" : "rows"}.</p>
        <span className={`inline-flex items-center gap-1 text-[color:var(--pl-accent)] transition-opacity ${more ? "opacity-100" : "opacity-0"}`} aria-hidden={!more}>
          Scroll for more fields <FiArrowRight aria-hidden="true" />
        </span>
      </div>
      {!expanded&&<dialog ref={dialog} aria-label="Full screen masked sample" className="m-auto h-[94dvh] w-[96vw] max-w-none rounded-2xl bg-[var(--pl-paper)] p-5 text-[var(--text)] backdrop:bg-black/70">
        <div className="flex items-center justify-between"><h2 className="text-lg font-bold">Masked sample</h2><button type="button" className="btn btn-primary" onClick={()=>dialog.current?.close()}>Close</button></div>
        <PreviewRows rows={rows} columns={columns} expanded/>
      </dialog>}
      <div style={expanded?{maxHeight:"72dvh"}:undefined} ref={viewport} role="region" aria-label="Masked sample rows" tabIndex={0} className="max-h-[55vh] w-full overflow-auto rounded-xl border border-[color:var(--pl-line)]">
        <table className="min-w-full text-left text-sm">
          <thead><tr>{columns.map((column, i) => <th key={i} scope="col" className="sticky top-0 whitespace-nowrap bg-[color:var(--pl-tint)] px-4 py-3 first-letter:uppercase">{column.replaceAll("_", " ")}</th>)}</tr></thead>
          <tbody>{rows.map((row, i) => <tr key={i} className="border-t border-[color:var(--pl-line)]">
            {columns.map((column, j) => <td key={j} className="whitespace-nowrap px-4 py-3 text-[color:var(--pl-quiet)]">{String(row[column] || "—")}</td>)}
          </tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}

export default function DatasetPreviewTable({ slug, sampleUrl, autoLoad = false }) {
  const [request, setRequest] = useState(autoLoad && sampleUrl ? 1 : 0);
  const [result, setResult] = useState(null);
  const completed = request > 0 && result?.request === request ? result : null;
  const loading = Boolean(slug && request && !completed);
  const { columns = [], rows = [], error = "" } = completed || {};
  const hasRows = rows.length > 0;
  const readable = new Set(columns.filter((key) => rows.some((row) => row[key] && !/^\s*(?:hidden by pixelleads|redacted|masked)\s*$/i.test(row[key]))));
  const displayColumns = [...columns].sort((a, b) => Number(readable.has(b)) - Number(readable.has(a)));

  useEffect(() => {
    if (!slug || !request) return;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort("timeout"), 12_000);

    async function load() {
      try {
        const response = await fetch(`/api/datasets/preview?slug=${encodeURIComponent(slug)}`, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("Preview request failed.");
        const json = await response.json();
        if (!controller.signal.aborted) {
          setResult({ request, columns: json.columns || [], rows: json.rows || [], error: json.message });
        }
      } catch {
        if (!controller.signal.aborted || controller.signal.reason === "timeout") {
          const error = controller.signal.reason === "timeout"
            ? "The preview took too long to load. Try again."
            : "The preview couldn’t load. Try again.";
          setResult({ request, error });
        }
      } finally {
        window.clearTimeout(timeout);
      }
    }

    load();
    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [slug, request]);

  return (
    <section id="preview-section" className="pl-panel mt-8 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold">Sample preview</h2>
          <p className="mt-1 text-sm text-[color:var(--pl-quiet)]">
            {sampleUrl ? "Pixelleads hides protected fields in the preview and the downloaded sample." : "No sample is available for this listing."}
          </p>
        </div>
        {sampleUrl && <div className="flex flex-wrap gap-3 text-sm">
          {!request && <button type="button" className="btn btn-primary gap-2" onClick={() => setRequest(1)}><FiEye />Preview sample</button>}
          <a download href={sampleUrl} className="inline-flex min-h-11 items-center gap-2 font-bold text-[color:var(--pl-accent)]"><FiDownload />Download sample</a>
        </div>}
      </div>
      {loading && <p role="status" className="mt-4">Loading sample…</p>}
      {error && <div role="alert" className="mt-4">
        <p className="pl-error">{error}</p>
        <button type="button" className="pl-link min-h-11" onClick={() => setRequest(request + 1)}>Retry preview</button>
      </div>}
      {hasRows && (readable.size ? <PreviewRows rows={rows} columns={displayColumns} /> : (
        <div className="mt-5 border-t border-[color:var(--pl-line)] pt-5">
          <p role="status" className="flex items-center gap-2 font-bold"><FiLock aria-hidden="true" /> All sample values are protected</p>
          <p className="my-2 text-sm text-[color:var(--pl-quiet)]">You can check these fields and download the masked sample to inspect the format.</p>
          <ul className="mb-4 flex flex-wrap gap-2">{columns.map((column, i) =>
            <li key={i} className="rounded-lg bg-[color:var(--pl-tint)] px-3 py-1 text-sm first-letter:uppercase">{column.replaceAll("_", " ")}</li>)}</ul>
          <details>
            <summary className="cursor-pointer py-2 font-semibold text-[color:var(--pl-accent)]">View masked rows</summary>
            <PreviewRows columns={columns} rows={rows} />
          </details>
        </div>
      ))}
    </section>
  );
}

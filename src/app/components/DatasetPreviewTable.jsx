"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FiDownload, FiEye, FiCpu, FiDatabase } from "react-icons/fi";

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

export default function DatasetPreviewTable({ slug, sampleUrl, autoLoad = false }) {
  const reduceMotion = useReducedMotion();
  const [request, setRequest] = useState(autoLoad && sampleUrl ? 1 : 0);
  const [result, setResult] = useState(null);
  const completed = request > 0 && result?.request === request ? result : null;
  const loading = Boolean(slug && request && !completed);
  const { columns = [], rows = [], error = "", tooBig = false } = completed || {};
  const loadedOnce = Boolean(completed && !error);
  const hasRows = rows.length > 0;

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
          setResult({ request, columns: json.columns, rows: json.rows, tooBig: json.tooBig, error: json.message });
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

  function moveSpotlight(event) {
    if (event.pointerType !== "mouse" || !hasRows || reduceMotion) return;
    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    target.style.setProperty("--preview-x", `${event.clientX - rect.left}px`);
    target.style.setProperty("--preview-y", `${event.clientY - rect.top}px`);
  }

  return (
    <div
      className="relative w-full min-w-0 max-w-full select-none"
      aria-busy={loading}
      onContextMenu={(e) => e.preventDefault()}
    >
      <style jsx global>{`
        #preview-section .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        #preview-section .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.02);
          border-radius: 10px;
        }
        #preview-section .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(105, 181, 167, 0.1);
          border-radius: 10px;
        }
        #preview-section .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(105, 181, 167, 0.3);
        }
        #preview-section {
          --mask-color: rgba(0, 0, 0, 0.95);
          --mask-bg: rgba(0, 0, 0, 0.6);
          --core-glow: rgba(255, 255, 255, 0.1);
          max-width: 100%;
        }
        .light #preview-section {
          --mask-color: rgba(255, 255, 255, 0.95);
          --mask-bg: rgba(255, 255, 255, 0.6);
          --core-glow: rgba(105, 181, 167, 0.2);
        }
        #preview-section .preview-mask {
          display: none;
        }
        @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
          #preview-section .preview-mask {
            display: block;
          }
          #terminal-container:not(:hover):not(:focus-within) .preview-spotlight-data {
            filter: blur(12px);
          }
          #terminal-container:hover .preview-idle,
          #terminal-container:has(:focus-visible) .preview-mask {
            display: none;
          }
        }
      `}</style>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-[color:var(--brand-primary)]">
            <FiDatabase className="motion-safe:animate-pulse" /> Intelligence Node
          </div>
          <p className="text-sm text-[color:var(--muted)] font-medium max-w-xl">
            {hasRows ? <>
              <span className="hidden [@media(hover:hover)_and_(pointer:fine)_and_(prefers-reduced-motion:no-preference)]:inline">Move your cursor over the table to inspect the sample. </span>
              Protected fields stay masked.
            </> : "Protected fields stay masked in the preview and download."}
          </p>
        </div>

        <div className="flex flex-wrap gap-3 md:justify-end">
          <motion.button
            type="button"
            whileHover={reduceMotion ? undefined : { scale: 1.02 }}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            onClick={() => setRequest((attempt) => attempt + 1)}
            disabled={loading || tooBig}
            className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-black uppercase tracking-widest bg-[color:var(--brand-primary)] text-white dark:text-[#072f1f] shadow-lg shadow-emerald-500/20 disabled:opacity-50 transition-all"
          >
            {loading ? <FiCpu className="motion-safe:animate-spin" /> : <FiEye />}
            {tooBig ? "File Too Large" : loading ? "Loading Preview" : error ? "Retry Preview" : loadedOnce ? "Refresh Data" : "Initialize Preview"}
          </motion.button>

          {sampleUrl && <motion.a
            whileHover={reduceMotion ? undefined : { scale: 1.02 }}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            href={sampleUrl}
            aria-label="Download masked sample (XLSX)"
            download
            className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-black uppercase tracking-widest border border-[color:var(--card-border)] bg-white/5 text-[color:var(--muted)] hover:text-[color:var(--text)] transition-all"
          >
            <FiDownload /> Sample (XLSX)
          </motion.a>}
        </div>
      </div>

      <div
        id="terminal-container"
        onPointerMove={moveSpotlight}
        className="relative isolate w-full max-w-full min-w-0 rounded-[2rem] border border-[color:var(--card-border)] bg-white/90 backdrop-blur-2xl overflow-hidden shadow-inner print:hidden group/terminal min-h-[400px] flex flex-col dark:bg-[#0d1814]/90"
      >
        {/* Visual effects only. The API masks protected fields before delivery. */}
        {hasRows && (
          <>
            {/* Watermark Overlay */}
            <div aria-hidden="true" className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center overflow-hidden opacity-[0.06] select-none rotate-12">
              <div className="flex flex-col gap-24">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="flex gap-24 whitespace-nowrap text-8xl font-black uppercase tracking-[0.5em]">
                    {Array.from({ length: 4 }).map((_, j) => (
                      <span key={j}>PIXELLEADS PROTECTED</span>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Dynamic Flashlight Mask - Theme Aware */}
            <div
              className="preview-mask absolute inset-0 z-20 pointer-events-none transition-opacity duration-500 opacity-0 group-hover/terminal:opacity-100"
              style={{
                background: `radial-gradient(circle 220px at var(--preview-x, 50%) var(--preview-y, 50%),
                  rgba(124, 209, 190, 0.25) 0%,
                  rgba(124, 209, 190, 0.08) 45%,
                  var(--mask-color) 100%)`
              }}
            />
            <div
              className="preview-mask absolute inset-0 z-[25] pointer-events-none transition-opacity duration-500 opacity-0 group-hover/terminal:opacity-100"
              style={{
                background: `radial-gradient(circle 100px at var(--preview-x, 50%) var(--preview-y, 50%),
                  var(--core-glow) 0%,
                  transparent 100%)`
              }}
            />

            {/* Theme-Aware Fallback (Blur) */}
            <div className="preview-mask preview-idle absolute inset-0 z-20 pointer-events-none bg-[color:var(--mask-bg)] backdrop-blur-sm" />
          </>
        )}

        <div role="region" aria-label="Masked sample rows" tabIndex={hasRows ? 0 : undefined} className={`w-full max-w-full min-w-0 overflow-auto overscroll-contain custom-scrollbar relative z-10 max-h-[68vh] [contain:layout_paint] focus-visible:outline-offset-[-4px] ${hasRows ? "preview-spotlight-data pb-16" : ""}`}>
          <table className={`min-w-full table-auto text-left border-collapse ${hasRows ? "w-max" : "w-full"}`}>
            <thead>
              <tr className="border-b border-[color:var(--card-border)] bg-[color:var(--card-bg)]">
                {(columns.length ? columns : ["Field Architecture"]).map((col) => (
                  <th
                    key={col}
                    scope="col"
                    className="sticky top-0 z-10 bg-[color:var(--card-bg)] backdrop-blur-xl px-5 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-[color:var(--brand-primary)] whitespace-nowrap"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[color:var(--card-border)]">
              <AnimatePresence>
                {loading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <motion.tr
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      key={`skeleton-${i}`}
                    >
                      {Array.from({ length: columns.length || 5 }).map((_, j) => (
                        <td key={j} className="px-6 py-5">
                          <div className="h-4 w-24 bg-[color:var(--pl-tint)] motion-safe:animate-pulse rounded-md" />
                        </td>
                      ))}
                    </motion.tr>
                  ))
                ) : rows.length > 0 ? (
                  rows.map((row, i) => (
                    <motion.tr
                      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: reduceMotion ? 0 : i * 0.03 }}
                      key={`row-${i}`}
                      className="group hover:bg-[color:var(--brand-primary)]/5 transition-colors"
                    >
                      {columns.map((col) => (
                        <td
                          key={col}
                          className="max-w-[280px] px-5 py-5 whitespace-nowrap overflow-hidden text-ellipsis text-sm font-medium text-[color:var(--text)] opacity-80 group-hover:opacity-100 transition-opacity"
                          title={stringifyCell(row[col])}
                        >
                          {stringifyCell(row[col])}
                        </td>
                      ))}
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={columns.length || 1}
                      className="px-3 sm:px-6 py-20 text-center"
                    >
                      <div className="flex flex-col items-center gap-4 max-w-xs mx-auto">
                        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-[color:var(--muted)] opacity-20">
                          <FiDatabase size={32} />
                        </div>
                        <div className="space-y-1">
                          <div role={error ? "alert" : "status"} className="text-sm font-black uppercase tracking-widest">
                            {error || (tooBig ? "Dataset Oversized" : loadedOnce ? "Empty Archive" : "Awaiting Initialization")}
                          </div>
                          <p className="text-xs text-[color:var(--muted)] font-medium leading-relaxed">
                            {tooBig
                              ? "This high-density archive exceeds preview memory limits."
                              : loadedOnce
                              ? "No data points were extracted from this slice."
                              : "The intelligence preview has not been initialized."}
                          </p>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {/* Floating Close Control */}
        <AnimatePresence>
          {loadedOnce && !loading && (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-4 right-5 z-40"
            >
              <button
                type="button"
                onClick={() => {
                  setRequest(0);
                  setResult(null);
                }}
                className="group/close flex min-h-9 items-center gap-2 rounded-xl px-4 py-2 bg-black/70 backdrop-blur-md border border-white/10 text-[9px] font-black uppercase tracking-[0.2em] text-white/90 hover:text-white hover:border-[color:var(--brand-primary)]/50 transition-all shadow-xl"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 motion-safe:animate-pulse" />
                Terminate Node
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}

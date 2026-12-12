"use client";

import Link from "next/link";
import { useState } from "react";
import { FiDownload, FiClock, FiDatabase, FiCheckCircle, FiEye } from "react-icons/fi";
import { formatDatasetPrice } from "@/lib/dataset-pricing";
import { CatalogLink } from "./CatalogControls";
import { SaveButtons } from "./MarketControls";

const number = new Intl.NumberFormat("en-US");
const date = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

function quantity(count) {
  if (count % 1_000_000 === 0) return count / 1_000_000 + "M";
  if (count % 1_000 === 0) return count / 1_000 + "K";
  return number.format(count);
}

function fileSize(bytes) {
  const mb = bytes / 1_000_000;
  if (mb >= 1) return `${mb.toFixed(mb >= 10 ? 0 : 1)} MB`;
  const kb = bytes / 1_000;
  return `${kb.toFixed(kb >= 10 ? 0 : 1)} KB`;
}

export default function FeaturedDatasetCard({ item, catalogContext = "" }) {
  const [records, setRecords] = useState(null);
  const selected = item.options.find(option => option.records === records) || item.options[0];
  const total = selected ? formatDatasetPrice(selected.amount, item.currency) : "";
  const slug = encodeURIComponent(item.slug);
  const query = [catalogContext, selected && "records=" + selected.records].filter(Boolean).join("&");
  const detail = "/datasets/" + slug + (query ? "?" + query : "");
  const remember = catalogContext ? item.slug : undefined;
  const Heading = catalogContext ? "h2" : "h3";
  const timestamp = item.verifiedAt || item.publishedAt;

  return (
    <article
      className="group relative flex min-w-0 [container-type:inline-size] [overflow-wrap:anywhere] flex-col min-h-[500px] 2xl:min-h-[520px]"
    >
      <div
        className="relative flex-1 flex min-w-0 flex-col rounded-[2rem] xl:rounded-[2.5rem] border border-[color:var(--card-border)] bg-[color:var(--card-bg)]/80 overflow-clip shadow-2xl motion-safe:transition-transform motion-safe:hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(16,185,129,0.15)] hover:border-[color:var(--brand-primary)]/30 dark:bg-[#13211d]/85 dark:border-emerald-200/15 dark:shadow-[0_24px_70px_rgba(0,0,0,0.45)] dark:hover:bg-[#182b25]/95 dark:hover:border-emerald-300/30"
      >

      <div className="absolute -top-24 -right-24 w-48 h-48 bg-[color:var(--brand-primary)]/10 blur-[80px] pointer-events-none group-hover:bg-[color:var(--brand-primary)]/20 transition-colors" />

      <div className="relative flex min-h-24 min-w-0 flex-col justify-end p-5 pb-3 xl:p-6 xl:pb-3">
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-1.5 mb-2">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--brand-primary)] shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
            <span className="truncate text-[10px] font-black uppercase tracking-[0.22em] text-[color:var(--brand-primary)] xl:tracking-[0.3em] [@container(max-width:366px)]:tracking-[clamp(.1em,2cqi_-_5px,.18em)] [@container(max-width:325px)]:text-[9px]">
              {item.type} Archive
            </span>
          </div>
          <span className="shrink-0 text-[10px] font-bold text-[color:var(--muted)] uppercase tracking-widest dark:text-slate-300 dark:opacity-80 [@container(max-width:366px)]:tracking-wider [@container(max-width:325px)]:text-[9px]">
            {item.sampleRows ? number.format(item.sampleRows) + " sample rows" : item.sampleUrl ? "Masked sample" : ""}
          </span>
        </div>
        <Heading className="text-[1.3rem] font-black text-[color:var(--text)] tracking-tight leading-tight group-hover:text-[color:var(--brand-primary)] transition-colors xl:text-[1.45rem]">
          <CatalogLink href={detail} remember={remember}>{item.title}</CatalogLink>
        </Heading>
      </div>

      <div className="min-w-0 px-5 pb-5 pt-3 xl:px-6 xl:pb-6 flex-1 flex flex-col">
        <p className="text-[13px] leading-relaxed text-[color:var(--muted)] line-clamp-2 mb-5 dark:text-slate-200 dark:opacity-90">
          {item.description}
        </p>

        {selected && (
          <div className="mb-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-1 px-1">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[color:var(--muted)]">Intelligence Volume</span>
              <span className="text-[11px] font-black text-[color:var(--brand-primary)]">
                {quantity(selected.records)} <span className="text-[9px] font-bold uppercase tracking-tight text-[color:var(--muted)]">Records</span>
              </span>
            </div>
            <div role="group" aria-label={`Order quantity for ${item.title}`}
              className="relative grid grid-flow-col auto-cols-fr gap-1 rounded-full border border-[color:var(--toggle-border)] bg-[color:var(--toggle-bg)]/90 p-1 shadow-inner shadow-black/10 dark:border-emerald-200/10 dark:bg-black/25">
              {item.options.map(option => {
                const active = selected.records === option.records;
                const short = quantity(option.records);
                const full = number.format(option.records);
                return (
                  <button key={option.records} type="button" aria-pressed={active}
                    aria-label={short === full ? `${full} records` : `${short} · ${full} records`}
                    onClick={() => setRecords(option.records)}
                    className={`min-h-9 rounded-full px-1 text-[10px] font-black tracking-[0.08em] transition-colors xl:text-[11px] [@media(pointer:coarse)]:min-h-11 ${active
                      ? "bg-gradient-to-b from-[#072f1f] to-emerald-700 text-white shadow-[0_8px_20px_rgba(16,185,129,0.32)] ring-1 ring-white/20"
                      : "text-[color:var(--muted)] hover:bg-white/40 hover:text-[color:var(--text)] dark:hover:bg-white/5"}`}>
                    {short}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 xl:gap-4 py-4 border-y border-[color:var(--card-border)]/40 dark:border-emerald-100/10">
           <div className="space-y-1">
              <div className="text-[9px] font-black uppercase tracking-[0.2em] text-[color:var(--muted)] flex items-center gap-1.5 dark:text-slate-300 dark:opacity-70">
                 <FiClock size={10} className="text-[color:var(--brand-primary)]" /> {item.verifiedAt ? "Verified" : "Published"}
              </div>
              <div className="text-[12px] font-black text-[color:var(--text)] tracking-tight dark:text-white">{timestamp ? date.format(new Date(timestamp)) : "—"}</div>
           </div>

           <div className="space-y-1 text-right">
              <div className="text-[9px] font-black uppercase tracking-[0.2em] text-[color:var(--muted)] flex items-center gap-1.5 justify-end dark:text-slate-300 dark:opacity-70">
                 Format <FiDatabase size={10} className="text-[color:var(--brand-primary)]" />
              </div>
              <div className="text-[11px] xl:text-[12px] font-black text-[color:var(--text)] tracking-tight dark:text-white">
                {item.fileExt || "—"}{item.sampleBytes > 0 && <span title="Sample file size"> · {fileSize(item.sampleBytes)}</span>}
              </div>
           </div>
        </div>

        <div className="mt-auto pt-5 flex flex-col gap-4">
          <div className="flex items-end justify-between">
             <div className="flex flex-col">
                <span className="text-[9px] font-black uppercase tracking-widest text-[color:var(--muted)] mb-1 dark:text-slate-300 dark:opacity-70">Total Acquisition</span>
                <div aria-live="polite" aria-atomic="true" className="flex items-start text-3xl font-black tracking-tighter text-[color:var(--text)] xl:text-[2.15rem]">
                  {total.startsWith("$") ? <><span className="mr-0.5 mt-1 text-lg opacity-60">$</span>{total.slice(1)}</> : total || "Quote"}
                </div>
             </div>
             {item.sampleUrl && (
               <div className="mb-1 flex flex-col items-end gap-1.5">
                 {catalogContext ? (
                   <CatalogLink href={detail + "&preview=1#preview-section"} remember={remember}
                     className="flex min-h-8 items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold text-[color:var(--pl-accent)] hover:bg-emerald-500/20">
                     <FiEye aria-hidden="true" size={13} /> Preview sample
                   </CatalogLink>
                 ) : (
                   <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[9px] font-black uppercase tracking-widest text-[color:var(--pl-accent)]">
                     <FiCheckCircle aria-hidden="true" /> {item.verifiedAt ? "Verified" : "Sample ready"}
                   </span>
                 )}
                 <span className="text-[9px] font-bold uppercase tracking-wide text-[color:var(--muted)]">{item.fields > 0 ? item.fields + " fields" : "Masked preview"}</span>
               </div>
             )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex">
              <CatalogLink
                href={detail}
                remember={remember}
                className="flex-1 inline-flex min-h-11 items-center justify-center rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] text-[10px] xl:text-[11px] font-black uppercase tracking-[0.16em] xl:tracking-[0.2em] hover:border-[color:var(--brand-primary)]/50 hover:bg-[color:var(--brand-primary)]/5 transition-all px-2 py-3 dark:border-emerald-200/15 dark:bg-white/5 dark:text-white dark:hover:bg-emerald-300/10"
              >
                Analyze
              </CatalogLink>
            </div>

            <div className="flex">
              <Link
                href={selected ? `/checkout?slug=${slug}&records=${selected.records}` : {pathname: "/custom-orders", query: {leadType: item.title}}}
                prefetch={false}
                className="flex-1 inline-flex min-h-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#072f1f] to-emerald-700 text-[10px] xl:text-[11px] font-black uppercase tracking-[0.16em] xl:tracking-[0.2em] text-white shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:brightness-110 transition-all px-2 py-3"
              >
                {selected ? "Acquire" : "Request"}
              </Link>
            </div>
          </div>

          {catalogContext && <SaveButtons slug={item.slug} card />}

          {item.sampleUrl && (
            <a href={item.sampleUrl} download aria-label={`Secure Sample Node · Download masked sample for ${item.title}`} className="group/sample flex min-h-7 items-center justify-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-[color:var(--muted)] hover:opacity-100 transition-all dark:text-slate-300 dark:opacity-70 dark:hover:text-white dark:hover:opacity-100">
              <FiDownload className="group-hover/sample:-translate-y-0.5 transition-transform" />
              Secure Sample Node
            </a>
          )}
        </div>
      </div>
      </div>
    </article>
  );
}

"use client";

import { CatalogLink as Link, ResultsLink } from "../CatalogControls";
import { useState } from "react";
import { FiArrowLeft, FiArrowRight, FiCheck } from "react-icons/fi";
import { formatDatasetPrice } from "@/lib/dataset-pricing";
import {AddToCart} from "../../components/CartControls";
import {SaveButtons} from "../MarketControls";
import {countryName} from "@/lib/market.mjs";
import DatasetPreviewTable from "../../components/DatasetPreviewTable";

export default function DatasetDetailClient({ dataset, autoPreview, selectedRecords, back }) {
  const [index, select] = useState(() => Math.max(0, dataset.options.findIndex((option) => option.records === selectedRecords)));
  const selected = dataset.options[index];

  return (
    <div className="pl-page max-w-6xl">
      <div className="mb-3 flex flex-wrap items-center gap-x-5 text-sm">
        <ResultsLink back={back} slug={dataset.slug} />
        <Link className="mb-1 inline-flex min-h-11 items-center gap-2 font-semibold text-[color:var(--pl-accent)]" href="/datasets">{!back && <FiArrowLeft />} All datasets</Link>
      </div>
      <div className="grid items-start gap-4 sm:gap-7 lg:grid-cols-[1fr_minmax(340px,42%)]">
        <div className="min-w-0">
          <p className="mb-3 text-sm font-bold text-[color:var(--pl-accent)]">{dataset.type}{dataset.fileExt && ` · ${dataset.fileExt}`}</p>
          <h1>{dataset.title}</h1>
          <SaveButtons slug={dataset.slug} visit/>
          <p className="mt-1 text-sm font-semibold">{[countryName(dataset.country),dataset.industry,dataset.audience].filter(Boolean).join(" · ")}</p>
          {dataset.verifiedAt && <p className="mt-2 text-sm">Last verified {new Date(dataset.verifiedAt).toLocaleDateString("en-US",{timeZone:"UTC",day:"numeric",month:"long",year:"numeric"})}</p>}
          {!!dataset.description && !dataset.description.includes("sample dataset for preview and requirements review") && <p className="mb-5 mt-4 max-w-xl text-[color:var(--pl-quiet)]">{dataset.description}</p>}
          <div className="mt-3 flex flex-wrap gap-3 font-semibold">
            {dataset.sampleRows > 0 && <span>{dataset.sampleRows.toLocaleString("en-US")} sample rows</span>}
            {dataset.fields > 0 && <span>{dataset.fields} fields</span>}
          </div>
          {dataset.sampleColumns.length > 0 && (
            <div className="my-5 max-w-xl border-t border-[color:var(--pl-line)] pt-5">
              <h2 className="mb-3 font-bold">Included fields</h2>
              <ul className="flex flex-wrap gap-2">
                {dataset.sampleColumns.map((field, i) =>
                  <li key={i} className="rounded-lg bg-[color:var(--pl-tint)] px-3 py-1.5 text-sm font-medium first-letter:uppercase">
                    {field.replaceAll("_", " ")}
                  </li>
                )}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-[color:var(--pl-quiet)]">
                These fields describe the sample. Coverage can vary by record. Your order includes the quantity you select.
              </p>
            </div>
          )}
          {dataset.sampleUrl && <a className="pl-link inline-flex min-h-11 items-center" href="#preview-section">See sample options</a>}
        </div>
        <div className="pl-panel">
          {selected ? <>
            <fieldset>
              <legend className="mb-3 font-bold">Choose your order quantity</legend>
              {dataset.options.map((option, i) =>
                <label key={option.records} className="mb-2 flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border border-[color:var(--pl-line)] px-3 text-sm transition-colors duration-150 has-[:checked]:border-[color:var(--pl-accent)] has-[:checked]:bg-[color:var(--pl-tint)]">
                  <input type="radio" className="accent-[color:var(--pl-accent)]" name="records" value={option.records} checked={index === i} onChange={() => select(i)} />
                  <span>{option.records.toLocaleString("en-US")} records</span>
                  <strong className="ml-auto">{formatDatasetPrice(option.amount, dataset.currency)}</strong>
                </label>)}
            </fieldset>
            <p className="my-3 flex items-start gap-2 text-sm text-[color:var(--pl-quiet)]"><FiCheck className="mt-1 shrink-0" />
              {dataset.readyQuantity === selected.records ? "We check your payment and order quantity before releasing the file." : "We prepare your selected quantity after verifying your crypto payment."}</p>
            <Link href={{ pathname: "/checkout", query: { slug: dataset.slug, records: selected.records } }} className="btn btn-primary w-full gap-2">
              Continue · {formatDatasetPrice(selected.amount, dataset.currency)} <FiArrowRight />
            </Link>
            <AddToCart slug={dataset.slug} records={selected.records} className="btn mt-3 w-full gap-2 border border-[color:var(--pl-line)]"/>
          </> : <p>This listing is currently unavailable for checkout.</p>}
          <Link className="pl-link mt-3 flex min-h-11 items-center justify-center text-sm" href={{ pathname: "/custom-orders", query: { leadType: dataset.title } }}>Request a different quantity</Link>
        </div>
      </div>
      <section id="preview-section" aria-labelledby="preview-title" className="mt-12 w-full min-w-0 py-0 md:mt-20">
        <div className="mb-6 space-y-2 md:mb-12">
          <h2 id="preview-title" className="text-3xl font-black text-[color:var(--text)]">Data DNA Preview</h2>
          <p className="max-w-2xl font-medium text-[color:var(--muted)]">
            {dataset.sampleUrl
              ? `Inspect the fields and sample rows in ${dataset.title} before you order.`
              : "No sample is available for this listing."}
          </p>
        </div>
        {dataset.sampleUrl && (
          <div className="relative isolate w-full min-w-0 overflow-clip rounded-[2.5rem] border border-[color:var(--card-border)] bg-[color:var(--bg)] p-1 shadow-2xl backdrop-blur-3xl dark:bg-[#101b17]/95">
            <div className="w-full min-w-0 rounded-[2.2rem] bg-[color:var(--card-bg)] p-4 backdrop-blur-3xl dark:bg-[#111f1a]/95 md:p-8">
              <DatasetPreviewTable slug={dataset.slug} sampleUrl={dataset.sampleUrl} autoLoad={autoPreview} />
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

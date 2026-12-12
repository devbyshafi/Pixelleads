"use client";

import { useState } from "react";
import { FiEdit3 } from "react-icons/fi";
import { catalogFields } from "@/lib/admin-catalog.mjs";
import { countryName } from "@/lib/market.mjs";
import AdminDatasetActions from "./AdminDatasetActions";
import AdminDatasetEditor from "./AdminDatasetEditor";
import { AdminButton, AdminEmptyState, AdminMessage, AdminStatusBadge } from "./AdminUi";
import styles from "./AdminDataset.module.css";

export default function AdminDatasetsClient({ datasets = [], canPrice }) {
  const [selection, setSelection] = useState([]);
  const [editor, setEditor] = useState(null);
  const [message, setMessage] = useState("");
  const selected = datasets.filter(({ id }) => selection.includes(id));
  const targets = selected.length ? selected : datasets;
  const suggestions = targets.filter((row) => Object.keys(row.suggestions).length > 0);

  function open(mode, rows) {
    setMessage("");
    setEditor({ mode, rows });
  }
  function close(text) {
    setEditor(null);
    if (typeof text === "string") {
      setMessage(text);
      setSelection([]);
    }
  }

  return (
    <div className="space-y-3">
      <AdminMessage>{message}</AdminMessage>
      {!datasets.length ? <AdminEmptyState title="No datasets match" description="Adjust search or filters to return catalog entries." /> :
        <section className={styles.list} aria-label="Dataset listings">
          <div className={styles.toolbar}>
            <label className={styles.check}>
              <input type="checkbox" checked={selected.length === datasets.length}
                ref={(input) => { if (input) input.indeterminate = selected.length > 0 && selected.length < datasets.length; }}
                onChange={(event) => setSelection(event.target.checked ? datasets.map(({ id }) => id) : [])} />
              {selected.length ? selected.length + " selected" : "Select page"}
            </label>
            <div className={styles.buttons}>
              <AdminButton variant="ghost" disabled={!suggestions.length} onClick={() => open("suggestions", suggestions)}>
                Review suggestions ({suggestions.length})
              </AdminButton>
              <AdminButton disabled={!selected.length} onClick={() => open("bulk", selected)}>Edit selected</AdminButton>
            </div>
          </div>
          <div className={styles.header}>
            <span>Dataset</span><span>Status & preview</span><span>Price and file</span><span>Actions</span>
          </div>
          {datasets.map((row) => {
            const name = row.displayName || row.title;
            const checked = selected.includes(row);
            const category = [countryName(row.country), row.industry, row.audience].filter(Boolean).join(" · ");
            return (
              <article key={row.id} className={styles.row} data-active={checked}>
                <div className="flex items-start min-w-0 gap-3">
                  <input type="checkbox" className={styles.box} checked={checked} aria-label={"Select " + name}
                    onChange={(e) => setSelection(e.target.checked ? [...selection, row.id] : selection.filter((id) => id !== row.id))} />
                  <div className="min-w-0 space-y-1">
                    <h2 className="text-sm font-extrabold">{name}</h2>
                    <p className={styles.help}>{row.slug}</p>
                    {category && <p>{category}</p>}
                    {row.featuredRank && <strong className="text-[color:var(--brand-primary)]">Featured #{row.featuredRank}</strong>}
                    {row.missing.length > 0 && <p className="text-[color:var(--admin-warn)]">Missing {row.missing.map((key) => catalogFields[key].toLowerCase()).join(", ")}</p>}
                  </div>
                </div>
                <div className="flex gap-2 flex-wrap items-start content-start">
                  <AdminStatusBadge status={row.status} />
                  <AdminStatusBadge status={row.previewStatus}>Preview {row.previewStatus}</AdminStatusBadge>
                  {row.verifiedAt && <span className="text-[color:var(--brand-primary)] font-semibold">Verified</span>}
                </div>
                <div className="grid gap-1 text-[color:var(--muted)]">
                  <span className="font-semibold text-[color:var(--text)]">{row.pricingGroup || "Automatic"} · {row.priceLabel}</span>
                  <span>{row.version !== "n/a" ? "V" + row.version + " · " : ""}{row.rowsLabel}</span>
                  <span>{row.sourceReady ? "Full source attached" : "Manual delivery required"}</span>
                </div>
                <AdminDatasetActions datasetId={row.id} datasetStatus={row.status} previewStatus={row.previewStatus} sourceReady={row.sourceReady}>
                  <AdminButton variant="ghost" onClick={() => open("single", [row])}><FiEdit3 className="mr-1.5" />Edit dataset</AdminButton>
                </AdminDatasetActions>
              </article>
            );
          })}
        </section>}
      {editor && <AdminDatasetEditor {...editor} canPrice={canPrice} onClose={close} />}
    </div>
  );
}

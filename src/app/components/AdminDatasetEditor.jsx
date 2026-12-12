"use client";

import { useState } from "react";
import { catalogFields, pricingGroups } from "@/lib/admin-catalog.mjs";
import { countries, countryName } from "@/lib/market.mjs";
import { AdminButton, AdminInput, AdminMessage, AdminPopup, AdminSelect, AdminTextarea } from "./AdminUi";
import { useCatalogSave } from "./useCatalogSave";
import styles from "./AdminDataset.module.css";

const countryOptions = Object.entries(countries).sort((a, b) => a[1].localeCompare(b[1], "en"));
const fieldLabels = { ...catalogFields, tags: "Search tags", subtitle: "Subtitle", verified: "Verified" };
const labelValue = (key, value) => {
  if (Array.isArray(value)) return value.join(", ") || "None";
  if (key === "country") return countryName(value) || "None";
  if (key === "verified") return value ? "Yes" : "No";
  return value || "None";
};
const parseTags = (input) => input.split(",").map((tag) => tag.trim()).filter(Boolean);
const editRow = ({ id, updatedAt }, changes) => ({ id, updatedAt, changes });

function CategoryFields({ draft, set, bulk, canPrice }) {
  const empty = bulk ? "Keep current" : "Unspecified";
  return (
    <div className={styles.pair}>
      <label className={styles.label}>Country
        <AdminSelect value={draft.country} onChange={(e) => set("country", e.target.value)}>
          <option value="">{empty}</option>
          {countryOptions.map(([code, name]) => <option key={code} value={code}>{name}</option>)}
        </AdminSelect>
      </label>
      <label className={styles.label}>Industry
        <AdminInput maxLength={100} value={draft.industry} placeholder={empty} onChange={(e) => set("industry", e.target.value)} />
      </label>
      <label className={styles.label}>Audience
        <AdminSelect value={draft.audience} onChange={(e) => set("audience", e.target.value)}>
          <option value="">{empty}</option>
          <option>B2B</option>
          <option>B2C</option>
        </AdminSelect>
      </label>
      <label className={styles.label}>Pricing group
        <AdminSelect disabled={!canPrice} value={draft.pricingGroup} onChange={(e) => set("pricingGroup", e.target.value)}>
          {(!draft.pricingGroup || bulk) && <option value="">{bulk ? empty : "Select a group"}</option>}
          {pricingGroups.map((group) => <option key={group}>{group}</option>)}
        </AdminSelect>
      </label>
    </div>
  );
}

function Suggestions({ row, draft, setDraft }) {
  const fields = Object.entries(row.suggestions).filter(([key]) => !draft[key]?.trim());
  if (!fields.length) return null;
  return (
    <section className={styles.note}>
      <div className="flex flex-wrap justify-between items-center gap-2">
        <strong>Suggested details</strong>
        <button type="button" className="pl-link py-2" onClick={() => setDraft({ ...draft, ...Object.fromEntries(fields) })}>
          Use suggestions
        </button>
      </div>
      <p>Choose the details you can confirm, then save your edits.</p>
      {fields.map(([key, value]) => (
        <button type="button" key={key} className={styles.pick} onClick={() => setDraft({ ...draft, [key]: value })}>
          <span>{fieldLabels[key]}</span> {labelValue(key, value)}
        </button>
      ))}
    </section>
  );
}

function ListingEditor({ row, canPrice, onClose }) {
  const [initial] = useState(() => ({
    displayName: row.displayName || "", description: row.description || "", subtitle: row.subtitle || "",
    country: row.country || "", industry: row.industry || "", audience: row.audience || "",
    tags: row.tags.join(", "), pricingGroup: row.pricingGroup || "", verified: Boolean(row.verifiedAt),
  }));
  const [draft, setDraft] = useState(initial);
  const set = (key, value) => setDraft({ ...draft, [key]: value });
  const changes = {};
  for (const [key, value] of Object.entries(draft)) {
    const next = typeof value === "string" ? value.trim() : value;
    if (next !== initial[key]) changes[key] = key === "tags" ? parseTags(next) : next === "" ? null : next;
  }
  const [renew, setRenew] = useState(false);
  if (renew && draft.verified) changes.verified = true;
  const sourceName = row.displayName || row.suggestions.displayName || row.title;
  const suggestedText = row.suggestedDescription.replace(sourceName, () => draft.displayName.trim() || sourceName);
  const { save, error, pending } = useCatalogSave();
  const disabled = !Object.keys(changes).length || pending;

  function submit(event) {
    event.preventDefault();
    if (!disabled) save({ action: "edit", rows: [editRow(row, changes)] }, () => onClose("Dataset saved."));
  }

  return (
    <AdminPopup open title="Edit dataset" onClose={pending ? undefined : onClose}
      description={"Original title • " + row.title + ". The URL stays at /datasets/" + row.slug + "."}>
      <form onSubmit={submit}>
        <fieldset className="grid gap-4 min-w-0" disabled={pending}>
          <Suggestions row={row} draft={draft} setDraft={setDraft} />
          <label className={styles.label}>Display title
            <AdminInput maxLength={200} required={Boolean(row.displayName)} value={draft.displayName}
              placeholder={row.title} onChange={(e) => set("displayName", e.target.value)} />
          </label>
          <label className={styles.label}>Subtitle
            <AdminInput maxLength={300} value={draft.subtitle} onChange={(e) => set("subtitle", e.target.value)} />
          </label>
          <label className={styles.label}>Catalog description
            <AdminTextarea rows={4} maxLength={5000} value={draft.description} onChange={(e) => set("description", e.target.value)} />
          </label>
          {draft.description && draft.description.trim() !== suggestedText && (
            <details className="admin-fold">
              <summary>Preview a description based on this sample</summary>
              <section className={styles.note}>
                {suggestedText}
                <button type="button" className="pl-link mt-2 block py-1" onClick={() => set("description", suggestedText)}>Use this description</button>
              </section>
            </details>
          )}
          <CategoryFields draft={draft} set={set} canPrice={canPrice} />
          <label className={styles.label}>Search tags
            <AdminInput placeholder="Separate tags with commas" value={draft.tags} onChange={(e) => set("tags", e.target.value)} />
          </label>
          <p className={styles.help}>Only the pricing group controls quantities and prices. Search tags are independent.</p>
          <label className={styles.check}>
            <input type="checkbox" checked={draft.verified} onChange={(e) => set("verified", e.target.checked)} />
            I have verified this listing and its sample
          </label>
          {row.verifiedAt && draft.verified && <div className={styles.note}>
            Last verified {new Date(row.verifiedAt).toLocaleDateString("en-US", { timeZone: "UTC" })}.
            <label className={styles.check}>
              <input type="checkbox" checked={renew} onChange={(e) => setRenew(e.target.checked)} />Record a new verification today
            </label>
          </div>}
          {changes.pricingGroup && <AdminMessage>Saving will switch this listing to {changes.pricingGroup} quantities and prices.</AdminMessage>}
          <AdminMessage type="error">{error}</AdminMessage>
          <div className={styles.buttons}>
            <AdminButton variant="ghost" onClick={onClose}>Cancel</AdminButton>
            <AdminButton disabled={disabled} type="submit">{pending ? "Saving…" : "Save changes"}</AdminButton>
          </div>
        </fieldset>
      </form>
    </AdminPopup>
  );
}

function SuggestedChanges({ rows, onClose }) {
  const { save, pending, error } = useCatalogSave();
  const targets = rows.filter((row) => Object.keys(row.suggestions).length);
  const [selected, setSelected] = useState([]);
  const edits = targets.map((row) => editRow(row, Object.fromEntries(Object.entries(row.suggestions)
    .filter(([key]) => selected.includes(row.id + key))))).filter((item) => Object.keys(item.changes).length);
  const all = targets.flatMap((row) => Object.keys(row.suggestions).map((key) => row.id + key));
  return (
    <AdminPopup open title="Review suggestions" description="Only checked details will be saved. Existing values and prices stay as they are."
      onClose={pending ? undefined : onClose}>
      <fieldset className="grid gap-3 min-w-0" disabled={pending}>
        <label className={styles.check}>
          <input type="checkbox" checked={selected.length === all.length} onChange={(e) => setSelected(e.target.checked ? all : [])} />
          Select all {all.length} suggestions
        </label>
        <div className={styles.review}>
          {targets.map((row) => (
            <section key={row.id} className={styles.note}>
              <strong>{row.displayName || row.title}</strong>
              {Object.entries(row.suggestions).map(([key, value]) => {
                const target = row.id + key;
                return (
                  <label key={key} className={styles.check}>
                    <input type="checkbox" checked={selected.includes(target)} onChange={(e) => setSelected(e.target.checked ?
                      [...selected, target] : selected.filter((id) => id !== target))} />
                    <span><span className={styles.help}>{fieldLabels[key]} · </span>{labelValue(key, value)}</span>
                  </label>
                );
              })}
            </section>
          ))}
        </div>
        <AdminMessage type="error">{error}</AdminMessage>
        <div className={styles.buttons}>
          <AdminButton variant="ghost" onClick={onClose}>Cancel</AdminButton>
          <AdminButton disabled={!edits.length} onClick={() => save({ action: "edit", rows: edits }, () => onClose("Suggestions saved."))}>
            {pending ? "Saving…" : "Save " + selected.length + " selected"}
          </AdminButton>
        </div>
      </fieldset>
    </AdminPopup>
  );
}

function BulkEditor({ rows, canPrice, onClose }) {
  const [draft, setDraft] = useState({ country: "", industry: "", audience: "", pricingGroup: "", tags: "" });
  const [review, setReview] = useState(false);
  const { save, pending, error } = useCatalogSave();
  const set = (key, value) => setDraft({ ...draft, [key]: value });
  const edits = rows.map((row) => {
    const changes = {};
    for (const [key, value] of Object.entries(draft)) {
      if (key !== "tags" && value.trim() && value.trim() !== row[key]) changes[key] = value.trim();
    }
    const tags = [...row.tags];
    for (const tag of parseTags(draft.tags)) {
      if (!tags.some((item) => item.toLowerCase() === tag.toLowerCase())) tags.push(tag);
    }
    if (tags.length !== row.tags.length) changes.tags = tags;
    return editRow(row, changes);
  }).filter((item) => Object.keys(item.changes).length);

  return (
    <AdminPopup open title={review ? "Review bulk changes" : "Edit selected datasets"} onClose={pending ? undefined : onClose}
      description={review ? "Review the values below before saving. Pricing changes affect new orders." :
        rows.length + " selected. Leave a field blank to preserve its value on each listing."}>
      {review ? (
        <div className={styles.review}>
          {edits.map(({ id, changes }) => {
            const row = rows.find((item) => item.id === id);
            return (
              <section key={id} className={styles.note}>
                <strong>{row.displayName || row.title}</strong>
                {Object.entries(changes).map(([key, next]) => (
                  <p key={key}>{fieldLabels[key]} · {labelValue(key, row[key])} → <b>{labelValue(key, next)}</b></p>
                ))}
              </section>
            );
          })}
        </div>
      ) : (
        <div className="grid gap-4">
          <CategoryFields bulk draft={draft} set={set} canPrice={canPrice} />
          <label className={styles.label}>Add search tags
            <AdminInput placeholder="Separate tags with commas" value={draft.tags} onChange={(e) => set("tags", e.target.value)} />
          </label>
        </div>
      )}
      <div className="mt-4 grid gap-3">
        <AdminMessage type="error">{error}</AdminMessage>
        <div className={styles.buttons}>
          <AdminButton disabled={pending} variant="ghost" onClick={review ? () => setReview(false) : onClose}>{review ? "Back" : "Cancel"}</AdminButton>
          {review ? <AdminButton disabled={pending} onClick={() => save({ action: "edit", rows: edits }, () => onClose("Bulk changes saved."))}>
            {pending ? "Saving…" : "Save changes"}</AdminButton> :
            <AdminButton disabled={!edits.length} onClick={() => setReview(true)}>Review changes ({edits.length})</AdminButton>}
        </div>
      </div>
    </AdminPopup>
  );
}

export default function AdminDatasetEditor({ mode, rows, ...props }) {
  if (mode === "suggestions") return <SuggestedChanges rows={rows} {...props} />;
  if (mode === "bulk") return <BulkEditor rows={rows} {...props} />;
  return <ListingEditor row={rows[0]} {...props} />;
}

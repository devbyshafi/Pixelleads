"use client";

import { useState } from "react";
import { FiArrowDown, FiArrowUp, FiX } from "react-icons/fi";
import { featureSlots } from "@/lib/admin-catalog.mjs";
import { AdminButton, AdminInput, AdminMessage, AdminPopup } from "./AdminUi";
import { catalogEndpoint, useCatalogSave } from "./useCatalogSave";
import styles from "./AdminDataset.module.css";

function FeaturedEditor({ choices, onClose }) {
  const expected = featureSlots(choices);
  const [slots, setSlots] = useState(expected);
  const [position, setPosition] = useState(0);
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(12);
  const { save, error, pending } = useCatalogSave();
  const byId = new Map(choices.map((row) => [row.id, row]));
  const results = choices.filter((row) => row.available &&
    (row.name + " " + row.slug).toLowerCase().includes(query.trim().toLowerCase()));
  const changed = slots.some((id, i) => id !== expected[i]);
  const unavailable = slots.some((id) => id && !byId.get(id)?.available);

  function swap(a, b) {
    const draft = slots.slice();
    [draft[a], draft[b]] = [draft[b], draft[a]];
    setSlots(draft);
    setPosition(b);
  }

  function choose(id) {
    const previous = slots.indexOf(id);
    if (previous >= 0) swap(previous, position);
    else setSlots(slots.map((item, i) => i === position ? id : item));
    setQuery("");
    setVisible(12);
    setPosition((position + 1) % 6);
  }

  return (
    <AdminPopup open title="Featured datasets" description="Choose a position, then pick a published dataset. Selecting an existing pick swaps the two positions."
      onClose={pending ? undefined : onClose}
      actions={<>
        <AdminButton variant="ghost" disabled={pending} onClick={() => onClose()}>Cancel</AdminButton>
        <AdminButton disabled={!changed || pending || unavailable}
          onClick={() => save({ action: "featured", slots, expected }, () => onClose("Featured datasets saved."))}>
          {pending ? "Saving…" : "Save featured datasets"}
        </AdminButton>
      </>}>
      <fieldset disabled={pending} className="grid min-w-0 gap-1">
        {slots.map((id, i) => (
          <div key={i} className={styles.slot} data-active={position === i}>
            <button type="button" aria-pressed={position === i} onClick={() => setPosition(i)} className="truncate text-left pl-2 font-bold">
              {i + 1}. {id ? byId.get(id)?.name : "Automatic"} {id && !byId.get(id)?.available && "(unavailable)"}
            </button>
            <button type="button" disabled={!i} onClick={() => swap(i, i - 1)} aria-label={"Move position " + (i + 1) + " up"}><FiArrowUp /></button>
            <button type="button" disabled={i === 5} onClick={() => swap(i, i + 1)} aria-label={"Move position " + (i + 1) + " down"}><FiArrowDown /></button>
            <button type="button" disabled={!id} onClick={() => setSlots(slots.map((item, index) => index === i ? null : item))}
              aria-label={"Clear position " + (i + 1)}><FiX /></button>
          </div>
        ))}
        <label className={styles.label + " mt-3"}>Search for position {position + 1}
          <AdminInput type="search" placeholder="Title or slug" value={query} onChange={(e) => { setQuery(e.target.value); setVisible(12); }} />
        </label>
        <div className={styles.results} key={query}>
          {results.length === 0 && <p className="p-3">No published matches.</p>}
          {results.slice(0, visible).map((row) => (
            <button type="button" key={row.id} onClick={() => choose(row.id)}>
              <strong>{row.name}</strong>
              <span>{row.slug}</span>
              {slots.includes(row.id) && <b>#{slots.indexOf(row.id) + 1}</b>}
            </button>
          ))}
          {results.length > visible && <button type="button" className="pl-link" onClick={() => setVisible(visible + 12)}>
            Show more · {results.length - visible} remaining
          </button>}
        </div>
        {unavailable && <AdminMessage type="error">Clear or replace unavailable listings to save.</AdminMessage>}
        <AdminMessage type="error">{error}</AdminMessage>
      </fieldset>
    </AdminPopup>
  );
}

export default function AdminDatasetFeatured() {
  const [options, setOptions] = useState(null);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState(null);

  async function open() {
    setLoading(true);
    setNotice(null);
    try {
      const response = await fetch(catalogEndpoint, { cache: "no-store" });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error();
      setOptions(result.choices);
    } catch {
      setNotice({ type: "error", text: "Could not load the featured list. Try again." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <AdminButton onClick={open} disabled={loading} variant="ghost">{loading ? "Loading…" : "Edit featured"}</AdminButton>
      {options && <FeaturedEditor choices={options} onClose={(text) => { setOptions(null); if (typeof text === "string") setNotice({ text }); }} />}
      <AdminMessage type={notice?.type}>{notice?.text}</AdminMessage>
    </>
  );
}

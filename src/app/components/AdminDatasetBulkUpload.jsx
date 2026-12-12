"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { slugifyDataset } from "@/lib/admin-catalog.mjs";
import { getDatasetPricing } from "@/lib/dataset-pricing";
import { AdminButton, AdminInput, AdminMessage, AdminPopup } from "./AdminUi";
import { uploadDataset } from "./AdminDatasetUploadForm";
import styles from "./AdminDataset.module.css";

function validate(item, items) {
  if (!item.file.size || !/\.(csv|xlsx)$/i.test(item.file.name)) return "Choose a nonempty CSV or XLSX file.";
  const slug = slugifyDataset(item.title);
  if (!slug || item.title.trim().length > 200) return "Enter a title of up to 200 characters with letters or numbers.";
  if (items.some((other) => other.id !== item.id && slugifyDataset(other.title) === slug)) return "Change this title to avoid a duplicate URL.";
  return "";
}

export default function AdminDatasetBulkUpload() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [progress, setProgress] = useState(0);
  const stop = useRef(false);
  const router = useRouter();
  const waiting = items.filter((item) => !item.saved && !item.conflict && !validate(item, items));
  const problems = items.filter((item) => !item.saved && (item.error || validate(item, items)));
  const saved = items.filter((item) => item.saved).length;
  const update = (id, props) => setItems((before) => before.map((item) => item.id === id ? { ...item, ...props } : item));

  function select(event) {
    const files = Array.from(event.target.files);
    event.target.value = "";
    if (files.length > 20) {
      setMessage("Choose up to 20 samples per batch.");
      setItems([]);
      return;
    }
    setMessage("");
    setItems(files.map((file, id) => ({ id, file, title: file.name.replace(/\.[^.]+$/, "").replaceAll("_", " ").trim() })));
  }

  async function submit() {
    if (pending || !waiting.length) return;
    setPending(true);
    setMessage("");
    stop.current = false;
    for (const { file, id, title } of waiting) {
      if (stop.current) break;
      setProgress(0);
      update(id, { uploading: true, error: "" });
      const data = new FormData();
      data.set("title", title);
      data.set("sample", file);
      try {
        const { ok, payload } = await uploadDataset(data, setProgress);
        if (ok && payload.ok) update(id, { saved: true, queued: payload.dataset.queued });
        else update(id, { conflict: Boolean(payload.existing), error: payload.existing ?
          "This URL already exists. Change the title to create a separate listing." : payload.error || "Upload failed. Check the catalog before retrying." });
      } catch {
        update(id, { error: "Upload unconfirmed. Check the catalog before retrying." });
      } finally {
        update(id, { uploading: false });
      }
    }
    setPending(false);
    router.refresh();
  }

  function close() {
    setOpen(false);
    setItems([]);
    setMessage("");
  }

  return (
    <>
      <AdminButton variant="ghost" onClick={() => setOpen(true)}>Bulk upload</AdminButton>
      <AdminPopup open={open} title="Upload samples" onClose={pending ? undefined : close}
        description="Choose up to 20 CSV or XLSX files. Each creates a separate unpublished listing. Existing URLs are protected.">
        <div className="grid gap-4">
          {!pending && <label className={styles.note}>
            <strong>{items.length ? "Choose a different batch" : "Sample files"}</strong>
            <input type="file" multiple accept=".csv,.xlsx" onChange={select} className="w-full mt-2 text-sm" />
          </label>}
          <AdminMessage type={pending ? "info" : "error"}>{message}</AdminMessage>
          {items.length > 0 && <>
            <p role="status" className="text-sm font-semibold">{saved} of {items.length} saved · {waiting.length} {pending ? "remaining" : "ready to upload"}</p>
            {!pending && problems.length > 0 && <AdminMessage type="error">
              Review {problems.length === 1 ? "this file" : "these files"} before continuing. {problems.map((item) => item.file.name).join(", ")}
            </AdminMessage>}
            {pending && <progress aria-label="Current upload" max={100} value={progress} className="w-full" />}
            <div className={styles.review}>
              {items.map((item) => {
                const problem = validate(item, items) || item.error;
                return (
                  <div key={item.id} className={styles.note}>
                    <label className={styles.label}>{item.file.name}
                      <AdminInput maxLength={200} disabled={pending || item.saved} value={item.title}
                        onChange={(e) => update(item.id, { title: e.target.value, error: "", conflict: false })} />
                    </label>
                    <p className={styles.help}>{getDatasetPricing(item.title).type} · /datasets/{slugifyDataset(item.title)}</p>
                    {item.uploading && <strong>Uploading…</strong>}
                    {item.saved ? <strong>{item.queued ? "Preview queued" : "Saved. Use Rebuild preview in the catalog."}</strong> :
                      <div className="flex flex-wrap gap-2 items-center justify-between">
                        {problem && <span className="text-[color:var(--admin-danger)]">{problem}</span>}
                        {!pending && <button type="button" className="pl-link py-2 ml-auto whitespace-nowrap" onClick={() => setItems(items.filter((other) => item.id !== other.id))}>Remove</button>}
                      </div>}
                  </div>
                );
              })}
            </div>
            <div className={styles.buttons}>
              {pending ? <AdminButton variant="ghost" onClick={() => { stop.current = true; setMessage("Stopping after the current file."); }}>Stop after this file</AdminButton> :
                <AdminButton variant="ghost" onClick={close}>Done</AdminButton>}
              {(pending || waiting.length > 0) && <AdminButton disabled={pending} onClick={submit}>
                {pending ? "Uploading…" : "Upload " + waiting.length + (waiting.length === 1 ? " sample" : " samples")}
              </AdminButton>}
            </div>
          </>}
        </div>
      </AdminPopup>
    </>
  );
}

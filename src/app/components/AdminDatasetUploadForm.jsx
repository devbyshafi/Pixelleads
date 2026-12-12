"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AdminButton, AdminInput, AdminMessage, AdminPopup, AdminTextarea } from "./AdminUi";

export function uploadDataset(formData, setProgress) {
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open("POST", "/api/admin/datasets/upload");
    request.responseType = "json";
    request.upload.onprogress = (event) => {
      if (event.lengthComputable && event.total) setProgress(Math.floor(100 * event.loaded / event.total));
    };
    request.onerror = request.onabort = request.ontimeout = reject;
    request.timeout = 300000;
    request.onload = () => resolve({ ok: request.status >= 200 && request.status < 300, payload: request.response || {} });
    request.send(formData);
  });
}

export default function AdminDatasetUploadForm({ initialOpen = false }) {
  const [open, setOpen] = useState(initialOpen);
  const [failed, setFailed] = useState(false);
  const [progress, setProgress] = useState(null);
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [existing, setExisting] = useState(null);

  function close() {
    setOpen(false);
    setExisting(null);
    if (initialOpen) router.replace("/admin/datasets", { scroll: false });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    if (!form.elements.file.files.length && !form.elements.sample.files.length) {
      setFailed(true);
      setMessage("Choose a sample or a full source file.");
      return;
    }
    setPending(true);
    setFailed(false);
    setProgress(null);
    setMessage("");

    const formData = new FormData(form);
    if (existing && event.nativeEvent.submitter?.value === "replace") {
      formData.set("replaceId", existing.id);
      formData.set("replaceUpdatedAt", existing.updatedAt);
    }
    setExisting(null);
    try {
      const { ok, payload } = await uploadDataset(formData, setProgress);
      if (!ok || !payload.ok) {
        setFailed(true);
        setExisting(payload.existing || null);
        setMessage(payload.error || "Upload failed.");
        return;
      }
      form.reset();
      setFailed(!payload.dataset.queued);
      setMessage(payload.dataset.queued ? "Queued dataset " + payload.dataset.slug + " for preview generation." :
        "Saved " + payload.dataset.slug + ". Use Rebuild preview in the catalog to start processing.");
      router.refresh();
    } catch {
      setFailed(true);
      setMessage("Could not confirm the upload. Check the catalog before trying again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <AdminButton onClick={() => {setMessage(""); setOpen(true);}}>Create dataset</AdminButton>
      <AdminPopup open={open} onClose={pending ? undefined : close} title="Create dataset" description="Upload a sample, a full source file, or both. The catalog uses the existing category quantities and prices.">
      <form onSubmit={handleSubmit} onChange={() => { if (existing) { setExisting(null); setMessage(""); } }} className="grid gap-4">
        <div className="grid gap-3 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-bold">Dataset title<AdminInput disabled={pending} name="title" maxLength={200} required /></label>
          <label className="grid gap-2 text-sm font-bold">Slug (optional)<AdminInput disabled={pending} name="slug" maxLength={80} /></label>
          <label className="grid gap-2 text-sm font-bold md:col-span-2">Subtitle<AdminInput disabled={pending} name="subtitle" maxLength={300} /></label>
          <label className="grid gap-2 text-sm font-bold md:col-span-2">Catalog description<AdminTextarea disabled={pending} name="description" maxLength={5000} /></label>
        </div>
        <div className="grid gap-3 min-w-0 md:grid-cols-2">
          <label className="rounded-xl border border-dashed border-white/15 bg-black/15 p-4 text-sm text-[color:var(--muted)]">
            <span className="mb-2 block text-xs font-black uppercase tracking-[0.16em] text-white">Full source file</span>
            <input disabled={pending} name="file" type="file" className="w-full text-sm" />
          </label>
          <label className="rounded-xl border border-dashed border-white/15 bg-black/15 p-4 text-sm text-[color:var(--muted)]">
            <span className="mb-2 block text-xs font-black uppercase tracking-[0.16em] text-white">Sample file</span>
            <input disabled={pending} name="sample" type="file" accept=".csv,.xlsx" className="w-full text-sm" />
          </label>
          <div className="md:col-span-2 rounded-xl border border-white/10 bg-white/[0.035] p-4">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-white">Sample preview</p>
            <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">We build the preview from the sample when available. For sample-only listings, upload the prepared file on each paid order.</p>
          </div>
        </div>
        <div className="flex flex-col gap-3 items-stretch">
          <AdminButton type="submit" disabled={pending}>{pending ? progress === 100 ? "Processing…" : "Uploading…" : "Upload dataset"}</AdminButton>
          {pending && <progress aria-label="Upload progress" max={100} value={progress ?? undefined} className="w-full" />}
          <AdminMessage type={failed ? "error" : "info"}>{message}</AdminMessage>
          {existing && <div className="grid gap-3 text-sm">
            <p>Replace the files for <strong>{existing.name}</strong> instead? This takes the listing offline until you publish the new version. Existing listing details stay unchanged.</p>
            <AdminButton type="submit" value="replace" variant="danger">Replace files for {existing.slug}</AdminButton>
          </div>}
        </div>
      </form>
    </AdminPopup>
    </>
  );
}

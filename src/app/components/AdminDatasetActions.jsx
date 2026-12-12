"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AdminActionGroup, AdminButton, AdminMessage } from "./AdminUi";

const ACTIONS = {
  publish: { route: "publish", message: "Dataset published." },
  rebuild: { route: "rebuild-preview", message: "Preview rebuild queued." },
  source: { route: "source", message: "Full source attached. Review the order quantity before delivery." },
};

export default function AdminDatasetActions({ datasetId, datasetStatus, previewStatus, sourceReady = true, children }) {
  const router = useRouter();
  const [message, setMessage] = useState(null);
  const [pendingAction, setPendingAction] = useState("");

  async function runAction(action, body) {
    const config = ACTIONS[action];
    setPendingAction(action);
    setMessage(null);
    try {
      const response = await fetch("/api/admin/datasets/" + datasetId + "/" + config.route, { method: "POST", body });
      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setMessage({ type: "error", text: payload.error || "Action failed." });
        return;
      }
      setMessage({ text: config.message });
      router.refresh();
    } catch {
      setMessage({ type: "error", text: "Could not confirm the update. Check the dataset before retrying." });
    } finally {
      setPendingAction("");
    }
  }

  function attachSource(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.set("file", file);
    event.target.value = "";
    runAction("source", formData);
  }

  return (
    <div className="admin-catalog-actions space-y-2">
      <AdminActionGroup>
        {children}
        {datasetStatus !== "PUBLISHED" && (
          <AdminButton onClick={() => runAction("publish")} disabled={Boolean(pendingAction) || previewStatus !== "READY"}>
            {pendingAction === "publish" ? "Publishing…" : "Publish dataset"}
          </AdminButton>
        )}
        <AdminButton variant="ghost" onClick={() => runAction("rebuild")} disabled={Boolean(pendingAction)}>
          {pendingAction === "rebuild" ? "Queuing…" : "Rebuild preview"}
        </AdminButton>
        {!sourceReady && (
          <label className="inline-flex cursor-pointer items-center font-semibold text-[color:var(--brand-primary)]">
            {pendingAction === "source" ? "Attaching…" : "Attach full source"}
            <input type="file" className="sr-only" onChange={attachSource} disabled={Boolean(pendingAction)} />
          </label>
        )}
      </AdminActionGroup>
      <AdminMessage type={message?.type}>{message?.text}</AdminMessage>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export const catalogEndpoint = "/api/admin/datasets/manage";

export function useCatalogSave() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function save(edit, onSaved) {
    if (pending) return;
    setPending(true);
    setError("");
    try {
      const response = await fetch(catalogEndpoint, {
        method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(edit),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) {
        setError(result.error || "The update failed. Check your edits and try again.");
        return;
      }
      onSaved();
      router.refresh();
    } catch {
      setError("Could not confirm the update. Refresh the catalog before trying again.");
    } finally {
      setPending(false);
    }
  }

  return { pending, error, save };
}

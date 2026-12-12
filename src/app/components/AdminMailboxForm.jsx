"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminButton, AdminMessage } from "./AdminUi";

export default function AdminMailboxForm({ endpoint, action, submit, confirm, fields, children, variant = "primary", className = "space-y-4", reset = false }) {
  const router = useRouter();
  const sending = useRef(false);
  const [state, setState] = useState({});
  async function handleSubmit(event) {
    event.preventDefault();
    if (sending.current || (confirm && !window.confirm(confirm))) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    sending.current = true;
    setState({ busy: true });
    try {
      const response = await fetch(endpoint, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, ...fields, action }),
      });
      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setState({ error: payload.error || "Couldn’t save the changes." });
        return;
      }
      if (reset) form.reset();
      setState({ message: payload.message || "Saved." });
      router.refresh();
    } catch {
      setState({ error: "We couldn’t confirm the change. Refresh before retrying." });
    } finally {
      sending.current = false;
    }
  }
  return (
    <form onSubmit={handleSubmit} className={className}>
      {children}
      <AdminButton variant={variant} type="submit" disabled={state.busy}>{state.busy ? "Working…" : submit}</AdminButton>
      {(state.error || state.message) && <AdminMessage type={state.error ? "error" : "info"}>{state.error || state.message}</AdminMessage>}
    </form>
  );
}

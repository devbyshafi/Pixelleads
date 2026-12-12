"use client";

import { useState } from "react";
import { FiCopy, FiPlus, FiTrash2 } from "react-icons/fi";
import AdminMailboxForm from "../../components/AdminMailboxForm";
import { AdminButton, AdminInput, AdminTextarea } from "../../components/AdminUi";

const endpoint = "/api/admin/quotes";
const blank = () => ({ description: "", quantity: "1", unitPrice: "" });
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function CopyPrivateLink({ href }) {
  const [state, setState] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(href);
      setState("Copied");
    } catch {
      setState("manual");
    }
  }
  return (
    <div className="space-y-2">
      <AdminButton variant="ghost" onClick={copy} className="gap-2"><FiCopy aria-hidden="true" />{state === "Copied" ? "Link copied" : "Copy private link"}</AdminButton>
      {state === "manual" && <AdminInput readOnly aria-label="Copy this private quote link" value={href} onFocus={(e) => e.target.select()} />}
    </div>
  );
}

export default function QuoteBuilder({ requestId, draft, today, expires, recipient, children }) {
  const [dirty, setDirty] = useState(false);
  const [lines, setLines] = useState(draft?.lines?.length ? draft.lines : [blank()]);
  const fields = { id: draft?.id, version: draft?.version, requestId };
  const update = (next) => {
    setDirty(true);
    setLines(next);
  };
  const change = (index, field) => (event) => {
    const value = event.target.value;
    update(lines.map((item, i) => i === index ? { ...item, [field]: value } : item));
  };
  const total = lines.reduce((sum, line) => sum + Math.round(Number(line.unitPrice) * 100) * Number(line.quantity), 0);
  return (
    <div className="space-y-6">
      <AdminMailboxForm endpoint={endpoint} fields={{ ...fields, lines }} action="draft" submit={draft ? "Update draft" : "Save draft"}>
        <label className="grid gap-2 text-sm font-semibold">Scope and delivery
          <AdminTextarea rows={4} required minLength={5} maxLength={2000} name="summary" onChange={() => setDirty(true)}
            defaultValue={draft?.summary} placeholder="Specify the audience, fields, file format and delivery time after payment." />
        </label>
        {lines.map((line, i) => (
          <fieldset className="grid min-w-0 grid-cols-2 items-end gap-3 rounded-xl border border-[color:var(--admin-border)] p-3 sm:grid-cols-[1fr_1fr_auto]" key={i}>
            <legend className="px-1 text-sm font-bold">Item {i + 1}</legend>
            <label className="col-span-full grid min-w-0 gap-2 text-sm font-semibold">Description
              <AdminInput required minLength={2} maxLength={180} placeholder="e.g. 25,000 retail records" value={line.description} onChange={change(i, "description")} />
            </label>
            <label className="grid min-w-0 gap-2 text-sm font-semibold">Quantity
              <AdminInput type="number" required min={1} max={100000000} step={1} value={line.quantity} onChange={change(i, "quantity")} />
            </label>
            <label className="grid min-w-0 gap-2 text-sm font-semibold">Price each (USD)
              <AdminInput type="number" inputMode="decimal" required min={0.01} max={99999999.99} step={0.01} placeholder="0.00" value={line.unitPrice} onChange={change(i, "unitPrice")} />
            </label>
            {lines.length > 1 && <AdminButton variant="ghost" onClick={() => update(lines.filter((_, index) => i !== index))} aria-label={"Remove item " + (i + 1)} className="gap-2">
              <FiTrash2 aria-hidden="true" />Remove
            </AdminButton>}
          </fieldset>
        ))}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <AdminButton variant="ghost" className="gap-2" onClick={() => update([...lines, blank()])} disabled={lines.length >= 20}><FiPlus />Add item</AdminButton>
          <span className="text-sm">Total <strong className="ml-2 text-lg tabular-nums">{money.format(total / 100)}</strong></span>
        </div>
        <label className="grid max-w-xs gap-2 text-sm font-semibold">Valid through (UTC)
          <AdminInput name="expires" type="date" min={today} required defaultValue={expires} onChange={() => setDirty(true)} />
        </label>
      </AdminMailboxForm>
      {draft && !dirty && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold">Customer preview</h3>
          {children}
          <AdminMailboxForm endpoint={endpoint} fields={fields} action="send" submit="Publish quote"
            confirm={"Publish this quote for " + recipient + "? Any previous open quote will expire."}>
            <p className="text-sm">Publishing replaces any open quote and creates a private link for <strong>{recipient}</strong>.</p>
          </AdminMailboxForm>
        </div>
      )}
      {(!draft || dirty) && <p className="text-sm text-[color:var(--muted)]">Save the draft to preview it before publishing.</p>}
    </div>
  );
}

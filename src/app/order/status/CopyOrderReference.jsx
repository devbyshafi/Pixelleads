"use client";

import { useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";

export default function CopyOrderReference({ orderId }) {
  const [result, setResult] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(orderId);
      setResult("Copied");
    } catch {
      setResult("Select the reference above to copy it manually.");
    }
  }

  return (
    <div className="min-w-0">
      <dt className="text-sm text-[color:var(--pl-quiet)]">Order reference</dt>
      <dd>
        <span className="mt-1 block select-all break-all font-mono text-sm">{orderId}</span>
        <button type="button" className="pl-link inline-flex min-h-11 items-center gap-2 text-sm" onClick={copy}>
          {result === "Copied" ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />} Copy reference
        </button>
        <span className="ml-2 text-sm" role="status">{result}</span>
      </dd>
    </div>
  );
}

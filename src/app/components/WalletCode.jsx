"use client";

import Image from "next/image";
import { useState } from "react";
import { FiDownload } from "react-icons/fi";

// Remount the image whenever the wallet changes. A previous QR must never be
// visible under another coin or network while the next request is in flight.
export default function WalletCode({ method, preview = false, children }) {
  return <Code key={method.id + method.qrImageUrl} method={method} preview={preview}>{children}</Code>;
}

function Code({ method, preview, children }) {
  const [state, setState] = useState("loading");
  const src = String(method.qrImageUrl || "").trim();
  const local = /^\/(?![\\/])/.test(src);
  const external = /^https:\/\//i.test(src);
  const title = method.coin + " / " + method.network;
  if ((!local && !external) || state === "error") {
    return <p className="my-4 rounded-xl border border-current p-3 text-sm font-semibold" role="alert">
      QR unavailable. {preview ? "Check the saved QR and wallet settings." : "Refresh or contact support before sending payment. If you already paid, submit your proof below."}
    </p>;
  }
  return (
    <>
      <div className="text-center">
        <div className="relative mx-auto aspect-square w-full max-w-[13rem] rounded-2xl border border-slate-200 bg-white p-2">
          {state === "loading" && <span role="status" className="absolute inset-0 grid place-items-center text-sm text-slate-700">Loading QR…</span>}
          <Image unoptimized width={384} height={384} loading="eager" src={src}
            alt={method.label + " payment QR"} referrerPolicy="no-referrer"
            onLoad={() => setState("ready")} onError={() => setState("error")}
            className="relative block aspect-square h-auto w-full object-contain" />
        </div>
        {!preview && <div className="mt-1 min-h-11">
          {state === "ready" && (local
            ? <a className="pl-link inline-flex min-h-11 items-center gap-2 text-sm" href={src} download={"Pixelleads-" + title.replace(/[^a-z0-9]+/gi, "-")}>
                <FiDownload aria-hidden="true" /> Download QR
              </a>
            : <a className="pl-link inline-flex min-h-11 items-center gap-2 text-sm" href={src} target="_blank" rel="noreferrer">Open QR to save</a>)}
        </div>}
      </div>
      {children}
    </>
  );
}

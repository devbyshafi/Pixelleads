"use client";

import { useEffect, useRef } from "react";
import { FiX } from "react-icons/fi";
import styles from "./PaymentDrawer.module.css";

export default function PaymentDrawer({ title, subtitle, busy, onClose, children, returnTo }) {
  const dialog = useRef(null);
  useEffect(() => {
    const panel = dialog.current;
    const trigger = returnTo || document.activeElement;
    const oldOverflow = document.body.style.overflow;
    panel.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      panel.close();
      document.body.style.overflow = oldOverflow;
      const fallback = document.getElementById("payment-queue-focus");
      const target = trigger?.isConnected && trigger !== document.body ? trigger : fallback;
      target?.focus({ preventScroll: trigger === target });
    };
  }, [returnTo]);
  return (
    <dialog className={styles.drawer} ref={dialog} aria-labelledby="payment-drawer-title"
      onCancel={(event) => { event.preventDefault(); if (!busy) onClose(); }}>
      <div className={styles.head}>
        <div className="min-w-0">
          <h2 id="payment-drawer-title" className="text-xl font-extrabold tracking-tight">{title}</h2>
          {subtitle && <p className="mt-1 break-words text-sm text-[color:var(--muted)]">{subtitle}</p>}
        </div>
        <button type="button" aria-label="Close panel" disabled={busy} onClick={onClose} className={styles.close}><FiX aria-hidden="true" /></button>
      </div>
      <div className={styles.content}>{children}</div>
    </dialog>
  );
}

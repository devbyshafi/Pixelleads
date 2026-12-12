"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FiArrowRight, FiCheck, FiMail } from "react-icons/fi";
import styles from "./Newsletter.module.css";

function previewSignup() {
  return { ok: true, message: "Preview signup complete." };
}

export function SignupForm({ subscribeAction, children, className = "" }) {
  const [result, submit, pending] = useActionState(subscribeAction ?? previewSignup, null);
  const [editing, setEditing] = useState(false);
  const feedback = !editing && !pending ? result : null;

  return (
    <form action={submit} onSubmit={() => setEditing(false)} aria-label={subscribeAction ? "Newsletter signup" : "Newsletter signup preview"}
      className={`${styles.form} ${className}`}>
      {children}
      <label htmlFor="newsletter-email" className={styles.emailLabel}>Email address</label>
      <div className={styles.fields}>
        <input id="newsletter-email" name="email" type="email" autoComplete="email" placeholder="you@example.com"
          maxLength={254} required readOnly={pending} defaultValue={result?.email ?? ""}
          aria-describedby="newsletter-feedback" onInput={() => setEditing(true)} />
        <button type="submit" disabled={pending}>
          {pending ? "Subscribing…" : "Subscribe"} <FiArrowRight aria-hidden="true" />
        </button>
      </div>
      <div className={styles.formFooter}>
        <span id="newsletter-feedback" role="status" data-saved={feedback?.ok || undefined} className={feedback?.ok === false ? styles.error : undefined}>
          {feedback?.ok && <FiCheck className="control-in" aria-hidden="true" />}{feedback?.message}
        </span>
        <Link href="/privacy" prefetch={false}>Privacy policy</Link>
      </div>
    </form>
  );
}

export default function PineMailroom({ subscribeAction }) {
  const section = useRef(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const element = section.current;
    if (!subscribeAction || !element || typeof IntersectionObserver !== "function") return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setHasEntered(true);
      observer.disconnect();
    }, { threshold: 0.18 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [subscribeAction]);

  return (
    <section ref={section} data-motion={!subscribeAction || hasEntered} className={`${styles.concept} ${styles.mailroom}`} aria-labelledby="newsletter-title">
      <div className={styles.intro}>
        <h2 id="newsletter-title">Stay in the loop with <em>Pixelleads.</em></h2>
        <p>Get new dataset releases and catalog updates delivered to your inbox.</p>
      </div>
      <div className={styles.mailPanel}>
        <div className={styles.mailIcon} aria-hidden="true"><FiMail /><FiCheck /></div>
        <SignupForm subscribeAction={subscribeAction} />
      </div>
    </section>
  );
}

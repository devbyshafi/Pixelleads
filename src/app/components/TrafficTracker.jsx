"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { FiShield } from "react-icons/fi";
import styles from "./TrafficTracker.module.css";

const VISITOR_COOKIE = "pixelleads_vid";
const SESSION_KEY = "pixelleads_sid";
const CONSENT_KEY = "pixelleads_analytics_consent";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function createId(prefix) {
  const value = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  return `${prefix}_${value.replace(/[^a-zA-Z0-9_-]/g, "")}`;
}

function readCookie(name) {
  if (typeof document === "undefined") return "";
  const match = document.cookie.split("; ").find((item) => item.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : "";
}

function writeCookie(name, value) {
  if (typeof document === "undefined") return;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=${COOKIE_MAX_AGE}; SameSite=Lax${secure}`;
}

function readConsent() {
  try {
    const saved = window.localStorage.getItem(CONSENT_KEY);
    if (saved === "granted" || saved === "denied") return saved;
  } catch {
    // Browsers may block persistent storage.
  }
  return "unset";
}

function clearIdentifiers() {
  try {
    document.cookie = `${VISITOR_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
  } catch {
    // Cookies are blocked.
  }
  try {
    window.sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Session storage is blocked.
  }
}

function analyticsIds() {
  try {
    let sessionKey = window.sessionStorage.getItem(SESSION_KEY);
    if (!sessionKey) {
      sessionKey = createId("s");
      window.sessionStorage.setItem(SESSION_KEY, sessionKey);
    }
    if (!readCookie(VISITOR_COOKIE)) writeCookie(VISITOR_COOKIE, createId("v"));
    const visitorKey = readCookie(VISITOR_COOKIE);
    return visitorKey ? { visitorKey, sessionKey } : null;
  } catch {
    return null;
  }
}

function trackedPath() {
  if (typeof window === "undefined") return "/";
  const {pathname,search}=window.location;
  if(pathname === "/datasets" || pathname.startsWith("/datasets/")){
    const params=new URLSearchParams(search);
    const safe=new URLSearchParams();
    for(const key of ["q","country","industry","audience","format","budget","preview"]){
      const value=params.get(key);
      if(value&&/^[\p{L}\s'-]{1,50}$/u.test(value)) safe.set(key,value);
    }
    return pathname+(safe.size?"?"+safe:"");
  }
  return pathname;
}

function shouldSkip(path) {
  return ["/admin", "/quotes", "/unsubscribe", "/account/quotes", "/api", "/_next", "/order/status/", "/invite/", "/reset-password/"].some((prefix) => path.startsWith(prefix));
}

function sendTrafficEvent(type) {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (readConsent() !== "granted") return;
  const path = trackedPath();
  if (shouldSkip(path)) return;

  const ids = analyticsIds();
  if (!ids) return;
  const payload = JSON.stringify({
    type,
    ...ids,
    path,
    ...(path.startsWith("/datasets?") && document.querySelector("[data-market-count]")?{metadata:{matches:Number(document.querySelector("[data-market-count]").dataset.marketCount)}}:{}),
    title: document.title || "",
    referrer: document.referrer && !shouldSkip(new URL(document.referrer).pathname) ? new URL(document.referrer).origin : "",
  });

  if (navigator.sendBeacon) {
    const sent = navigator.sendBeacon("/api/traffic/collect", new Blob([payload], { type: "application/json" }));
    if (sent) return;
  }

  fetch("/api/traffic/collect", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: payload,
    keepalive: true,
    cache: "no-store",
  }).catch(() => {});
}

export default function TrafficTracker({ editing, onClose }) {
  const pathname = usePathname();
  const query = useSearchParams().toString();
  const titleRef = useRef(null);
  const lastPathRef = useRef("");
  const [consent, setConsent] = useState("loading");

  useEffect(() => {
    function syncConsent() {
      const choice = readConsent();
      if (choice !== "granted") clearIdentifiers();
      setConsent(choice);
    }
    function onStorage(event) {
      if (event.key === CONSENT_KEY || event.key === null) syncConsent();
    }
    syncConsent();
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (editing) titleRef.current?.focus();
  }, [editing]);

  useEffect(() => {
    if (consent !== "granted") {
      lastPathRef.current = "";
      return;
    }
    const current = trackedPath();
    if (lastPathRef.current === current || shouldSkip(current)) return;
    lastPathRef.current = current;
    sendTrafficEvent("PAGE_VIEW");
  }, [pathname, query, consent]);

  useEffect(() => {
    if (consent !== "granted") return;
    function heartbeat() {
      if (document.visibilityState === "visible") {
        sendTrafficEvent("HEARTBEAT");
      }
    }

    const timer = window.setInterval(heartbeat, 30000);
    document.addEventListener("visibilitychange", heartbeat);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", heartbeat);
    };
  }, [consent]);

  function closePreferences() {
    if (editing) {
      onClose();
      document.getElementById("analytics-preferences")?.focus({ preventScroll: true });
    }
  }

  function chooseConsent(value) {
    try {
      window.localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // Keep essential-only behavior if the choice cannot be saved.
      value = "denied";
    }
    if (value === "denied") clearIdentifiers();
    setConsent(value);
    closePreferences();
  }

  if (!editing && ((consent !== "unset" && consent !== "loading") || shouldSkip(pathname || "/"))) return null;

  return (
    <aside onKeyDown={(event) => { if (event.key === "Escape") closePreferences(); }} className={styles.notice} data-editing={editing} data-loading={consent === "loading"} aria-labelledby="analytics-title" aria-describedby="analytics-description">
      <div className={styles.heading}>
        <span className={styles.mark}>
          <FiShield aria-hidden="true" />
        </span>
        <h2 ref={titleRef} tabIndex={-1} id="analytics-title" className={styles.title}>Analytics preferences</h2>
      </div>

      <p id="analytics-description" className={styles.description}>
        Help us understand visits. We link emails only after sign-in, checkout or a form submission.{" "}
        <Link href="/privacy" prefetch={false} className={styles.policy}>Privacy policy</Link>
      </p>

      {editing && consent !== "unset" && <p className={styles.description} role="status">
        {consent === "granted" ? "Analytics are currently allowed." : "Only essential cookies are active."}
      </p>}
      <div className={styles.actions}>
        <button type="button" onClick={() => chooseConsent("denied")} className={styles.choice}>
          Essential only
        </button>
        <button type="button" onClick={() => chooseConsent("granted")} className={styles.choice}>
          Allow analytics
        </button>
      </div>
    </aside>
  );
}

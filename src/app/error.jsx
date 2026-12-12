"use client";

import Link from "next/link";
import { useEffect, useTransition } from "react";

export default function RouteError({ reset }) {
  useEffect(()=>{
    const area=window.location.pathname.split("/")[1] || "site";
    fetch("/api/site-issue?area="+encodeURIComponent(area),{method:"POST",keepalive:true}).catch(()=>{});
  },[]);
  const [retrying, retry] = useTransition();
  return (
    <section className="pl-page max-w-xl text-center" aria-labelledby="route-error-title">
      <h1 id="route-error-title">This page couldn’t load</h1>
      <p className="mt-4 text-[color:var(--pl-quiet)]">Try again in a moment or return to the homepage.</p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-5">
        <button type="button" onClick={() => retry(reset)} disabled={retrying} className="btn btn-primary">
          {retrying ? "Retrying…" : "Try again"}
        </button>
        <Link href="/" className="pl-link">Home</Link>
      </div>
    </section>
  );
}

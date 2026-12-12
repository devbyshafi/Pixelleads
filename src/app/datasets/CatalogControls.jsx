"use client";

import Link, { useLinkStatus } from "next/link";
import { resultsPath } from "./paths";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useLayoutEffect, useState, useTransition } from "react";
import { FiChevronDown, FiSliders } from "react-icons/fi";
import RouteSkeleton from "../components/RouteSkeleton";
import styles from "./catalog.module.css";

// A return initiated by this link restores the exact position once. Native Back
// and Forward remain under the router's own scroll restoration.
let returnPosition = null;
let origin = null;

function Pending({ children }) {
  return <span role="status" className={styles.pending}>{children}</span>;
}

function LinkProgress() {
  const { pending } = useLinkStatus();
  return pending ? <Pending>Loading…</Pending> : null;
}

export function CatalogLink({ remember, children, ...props }) {
  return (
    <Link prefetch={false} {...props} onNavigate={() => {
      if (remember) origin = { target: remember, y: window.scrollY };
    }}>
      {children}<LinkProgress />
    </Link>
  );
}

export function ResultsLink({ back, slug }) {
  if (!back) return null;
  return (
    <Link href={back} scroll={false} prefetch={false} className="pl-link inline-flex min-h-11 items-center"
      onNavigate={() => {
        returnPosition = { back, y: origin?.target === slug ? origin.y : 0 };
      }}>
      Back to results<LinkProgress />
    </Link>
  );
}

export function SearchForm({ children, className, catalog = false }) {
  const router = useRouter();
  const [busy, startTransition] = useTransition();
  useLayoutEffect(() => {
    if (!catalog || !returnPosition) return;
    const { back, y } = returnPosition;
    returnPosition = null;
    if (back === catalog) {
      window.scrollTo({ top: y, behavior: "instant" });
    }
  }, [catalog]);

  function search(event) {
    event.preventDefault();
    const fields = new URLSearchParams(new FormData(event.currentTarget));
    fields.set("q", fields.get("q")?.trim() || "");
    for (const key of ["q", "tag","country","industry","audience","format","budget", "sort"]) {
      if (!fields.get(key) || (key === "sort" && fields.get(key) === "recent")) fields.delete(key);
    }
    const destination = "/datasets" + (fields.size ? "?" + fields : "");
    startTransition(() => router.push(destination));
  }

  return (
    <form action="/datasets" method="get" role="search" aria-label="Search datasets" aria-busy={busy}
      className={className} onSubmit={search}>
      {children}
      {busy && <Pending>Searching datasets…</Pending>}
      {busy && catalog && <div className={styles.waitResults}><RouteSkeleton/></div>}
    </form>
  );
}

export function Refinements({ children, active }) {
  const [expanded, setExpanded] = useState(active);
  return (
    <>
      <button type="button" className={styles.filterToggle} aria-expanded={expanded}
        aria-controls="catalog-options" onClick={() => setExpanded(!expanded)}>
        <FiSliders aria-hidden="true" /> Filters and sort <FiChevronDown aria-hidden="true" />
      </button>
      <div id="catalog-options" className={styles.options} data-expanded={expanded}>{children}</div>
    </>
  );
}

export function FeaturedGrid({ children, count }) {
  const [expanded, setExpanded] = useState(false);
  function toggle(event) {
    const button = event.currentTarget;
    setExpanded(!expanded);
    requestAnimationFrame(() => {
      if (expanded) button.scrollIntoView({ block: "nearest" });
      else document.querySelector("#featured-list article:nth-child(4) a")?.focus();
    });
  }

  return (
    <>
      <div id="featured-list" className={styles.grid} data-expanded={expanded}>{children}</div>
      {count > 3 && <button type="button" className={styles.showMore} aria-expanded={expanded}
        aria-controls="featured-list" onClick={toggle}>
        {expanded ? "Show fewer datasets" : "Show " + (count - 3) + " more datasets"} <FiChevronDown aria-hidden="true" />
      </button>}
    </>
  );
}

export function MissingDatasetLink() {
  const pathname = usePathname();
  const params = useSearchParams();
  if (!pathname.startsWith("/datasets/") || params.get("from") !== "catalog") return null;
  return <ResultsLink back={resultsPath(Object.fromEntries(params))} slug={pathname.split("/").pop()} />;
}

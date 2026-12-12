"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function PolicyContents({ sections, relatedHref, relatedTitle }) {
  const [active, setActive] = useState(sections[0].id);
  const desktop = useRef(null);

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id)).filter(Boolean);
    let frame;
    function update() {
      frame = null;
      const atTop = targets.filter((element) => element.getBoundingClientRect().top <= 130);
      setActive((atTop.at(-1) || targets[0]).id);
    }
    function schedule() {
      if (frame == null) frame = requestAnimationFrame(update);
    }
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [sections]);

  useEffect(() => {
    const nav = desktop.current;
    const item = nav.querySelector('[aria-current="location"]');
    if (!item || !nav.offsetHeight || nav.contains(document.activeElement)) return;
    if (item.offsetTop < nav.scrollTop || item.offsetTop + item.offsetHeight > nav.scrollTop + nav.clientHeight) {
      nav.scrollTop = item.offsetTop - nav.clientHeight / 2;
    }
  }, [active]);

  const links = sections.map(({ id, title }) => (
    <a key={id} href={"#" + id} aria-current={id === active ? "location" : undefined}
      onClick={(event) => {
        const menu = event.currentTarget.closest("details");
        if (menu && !event.metaKey && !event.ctrlKey && !event.shiftKey) menu.open = false;
      }}
      className="flex min-h-11 items-center rounded-lg px-3 py-1.5 text-sm text-[color:var(--pl-quiet)] hover:bg-[color:var(--pl-tint)] aria-[current=location]:bg-[color:var(--pl-tint)] aria-[current=location]:font-semibold aria-[current=location]:text-[color:var(--pl-accent)] lg:min-h-8">
      {title}
    </a>
  ));

  return (
    <aside className="min-w-0 self-start lg:sticky lg:top-24">
      <details className="rounded-xl border border-[color:var(--pl-line)] bg-[color:var(--pl-paper)] px-3 lg:hidden">
        <summary className="cursor-pointer py-3 font-bold">Jump to a section</summary>
        <nav aria-label="Policy sections" className="pb-3">{links}</nav>
      </details>
      <nav ref={desktop} aria-label="Policy sections" className="relative hidden max-h-[calc(100dvh-12rem)] overflow-auto pr-3 lg:block">
        <h2 className="mb-3 px-3 text-lg font-bold">On this page</h2>
        {links}
      </nav>
      <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm lg:mx-3 lg:border-t lg:border-[color:var(--pl-line)] lg:pt-4">
        <Link className="pl-link" href={relatedHref}>{relatedTitle}</Link>
        <Link className="pl-link" href="/refund">Refund policy</Link>
      </p>
    </aside>
  );
}

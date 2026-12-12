"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiFileText } from "react-icons/fi";
import heroStyles from "./CatalogHero.module.css";
import styles from "./QuoteNote.module.css";

export function RequestActions() {
  return (
    <div className={styles.actions}>
      <Link href="/custom-orders" className={styles.primary} prefetch={false}>Start a request <FiArrowRight aria-hidden="true" /></Link>
      <Link href="/contact" className={styles.secondary} prefetch={false}>Contact us <FiArrowUpRight aria-hidden="true" /></Link>
    </div>
  );
}

export default function QuoteNote({ animateOnLoad = false }) {
  const section = useRef(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const element = section.current;
    if (animateOnLoad || !element || typeof IntersectionObserver !== "function") return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setHasEntered(true);
      observer.disconnect();
    }, { threshold: 0.18 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [animateOnLoad]);

  return (
    <section id="custom-dataset" ref={section} className={`${heroStyles.theme} ${styles.quote}`} aria-labelledby="quote-note-heading" data-motion={animateOnLoad || hasEntered}>
      <div className={styles.quoteBadge} aria-hidden="true"><FiFileText /></div>
      <div className={styles.intro}>
        <h2 id="quote-note-heading">Get a quote for a <em>custom dataset.</em></h2>
        <p>Tell us the audience you need and how many records you’re looking for. We’ll confirm what we can deliver and what it will cost.</p>
      </div>
      <div className={styles.quoteActions}><RequestActions /></div>
    </section>
  );
}

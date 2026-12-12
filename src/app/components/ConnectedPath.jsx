"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import { createProcessSteps } from "./processSteps";
import heroStyles from "./CatalogHero.module.css";
import styles from "./ConnectedPath.module.css";

export default function ConnectedPath({ sampleSlug, motion }) {
  const section = useRef(null);
  const [hasEntered, setHasEntered] = useState(false);
  const steps = createProcessSteps(sampleSlug);

  useEffect(() => {
    const element = section.current;
    if (motion !== undefined || !element || typeof IntersectionObserver !== "function") return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setHasEntered(true);
      observer.disconnect();
    }, { threshold: 0.18 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [motion]);

  return (
    <section id="how-it-works" ref={section} className={`${heroStyles.theme} ${styles.path}`} aria-labelledby="process-heading" data-motion={motion ?? hasEntered}>
      <div className={styles.bridge} aria-hidden="true"><FiArrowDown /></div>
      <div className={styles.heading}>
        <h2 id="process-heading">How it works</h2>
        <p>Go from your shortlist to a dataset ready for your campaign.</p>
      </div>
      <ol className={styles.steps}>
        {steps.map(({ label, title, description, href, action, icon: Icon }, index) => (
          <li key={label} style={{ "--step-index": index }}>
            <div className={styles.node}><Icon aria-hidden="true" /></div>
            <h3>{title}</h3>
            <p>{description}</p>
            <Link href={href} prefetch={false} className={styles.action}>{action}<FiArrowUpRight aria-hidden="true" /></Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

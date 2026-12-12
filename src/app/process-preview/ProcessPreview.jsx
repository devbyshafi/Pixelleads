"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  FiArrowDown, FiArrowRight, FiArrowUpRight, FiCheck, FiChevronDown, FiFileText,
  FiList, FiRotateCcw,
} from "react-icons/fi";
import homeStyles from "../HomeContent.module.css";
import heroStyles from "../components/CatalogHero.module.css";
import ConnectedPath from "../components/ConnectedPath";
import { createProcessSteps } from "../components/processSteps";
import styles from "./ProcessPreview.module.css";

const numbers = new Intl.NumberFormat("en-US");
const concepts = ["Connected path", "Sample handoff", "Step inspector", "Pine ribbon", "Field guide"];

function StepLink({ step }) {
  return <Link href={step.href} prefetch={false} className={styles.action}>{step.action}<FiArrowUpRight aria-hidden="true" /></Link>;
}

function SampleHandoff({ steps, sample }) {
  return (
    <section className={styles.handoffSection} aria-labelledby="process-title">
      <div className={styles.handoffBridge}>
        <a href="#sample-sheet">Look inside a dataset <FiArrowDown aria-hidden="true" /></a>
      </div>
      <div className={styles.handoffPanel}>
        <div className={styles.handoffCopy}>
          <h2 id="process-title">How it works</h2>
          <ol className={styles.compactSteps}>
            {steps.map((step, index) => (
              <li key={step.label}>
                <span aria-hidden="true">0{index + 1}</span>
                <div><h3>{step.title}</h3><p>{step.description}</p></div>
              </li>
            ))}
          </ol>
        </div>
        <div id="sample-sheet" className={styles.sampleStack}>
          <div className={styles.sampleSheet}>
            <p className={styles.sampleLabel}><FiFileText aria-hidden="true" /> {sample ? "Dataset sample" : "Dataset listings"}</p>
            <h3>{sample?.title ?? "Find an available sample"}</h3>
            {sample ? (
              <dl className={styles.sampleFacts}>
                <div><dt>File format</dt><dd>{sample.fileExt}</dd></div>
                {sample.totalRecords > 0 && <div><dt>Dataset records</dt><dd>{numbers.format(sample.totalRecords)}</dd></div>}
              </dl>
            ) : <p className={styles.sampleFallback}>Open a listing to see its available fields and sample options.</p>}
            <StepLink step={steps[1]} />
          </div>
        </div>
      </div>
    </section>
  );
}

function StepInspector({ steps }) {
  const [selected, setSelected] = useState(0);
  const step = steps[selected];
  const Icon = step.icon;

  return (
    <section className={styles.inspectorSection} aria-labelledby="process-title">
      <div className={styles.inspectorBridge} aria-hidden="true" />
      <div className={styles.inspectorPanel}>
        <div className={styles.stepSelector} role="group" aria-label="Explore the steps" style={{ "--selected-step": selected }}>
          {steps.map(({ label, icon: StepIcon }, index) => (
            <button type="button" key={label} aria-controls="selected-step" aria-pressed={index === selected} onClick={() => setSelected(index)}>
              <StepIcon aria-hidden="true" /> {label}
            </button>
          ))}
        </div>
        <h2 id="process-title">How it works</h2>
        <div id="selected-step" aria-live="polite">
          <div key={step.label} className={styles.inspectorDetail}>
            <div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <StepLink step={step} />
            </div>
            <div className={styles.inspectorFacts}>
              <Icon aria-hidden="true" />
              <ul>{step.details.map((item) => <li key={item}><FiCheck aria-hidden="true" />{item}</li>)}</ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PineRibbon({ steps }) {
  return (
    <section className={styles.ribbonSection} aria-labelledby="process-title">
      <div className={styles.ribbonBridge} aria-hidden="true"><span /><span /><span /></div>
      <div className={styles.ribbonPanel}>
        <div className={styles.ribbonHeading}>
          <h2 id="process-title">How it works</h2>
          <p>Browse the catalog, check what’s inside, then choose how to order.</p>
        </div>
        <ol className={styles.ribbonSteps}>
          {steps.map(({ icon: Icon, ...step }, index) => (
            <li key={step.label} style={{ "--step-index": index }}>
              <div className={styles.ribbonIcon}><Icon aria-hidden="true" /> <span aria-hidden="true">0{index + 1}</span></div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <StepLink step={step} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function FieldGuide({ steps }) {
  return (
    <section className={styles.guideSection} aria-labelledby="process-title">
      <div className={styles.guideBridge}>
        <a href="#guide-steps"><FiList aria-hidden="true" /> Explore the steps <FiArrowDown aria-hidden="true" /></a>
      </div>
      <div className={styles.guidePanel}>
        <div>
          <h2 id="process-title">How it works</h2>
          <p>See what to check before you order or ask for a custom list.</p>
        </div>
        <ol id="guide-steps" className={styles.guideSteps}>
          {steps.map(({ icon: Icon, ...step }, index) => (
            <li key={step.label}>
              <details name="process-guide" open={index === 0}>
                <summary><Icon aria-hidden="true" /> {step.title} <FiChevronDown className={styles.guideChevron} aria-hidden="true" /></summary>
                <div className={styles.guideDetail}><p>{step.description}</p><StepLink step={step} /></div>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const layouts = [ConnectedPath, SampleHandoff, StepInspector, PineRibbon, FieldGuide];

export default function ProcessPreview({ design, sample, total, children }) {
  const transition = useRef(null);
  const [visibleDesign, setVisibleDesign] = useState(null);
  const [replay, setReplay] = useState(0);
  const Concept = layouts[design - 1];

  useEffect(() => {
    const element = transition.current;
    if (!element || typeof IntersectionObserver !== "function") return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setVisibleDesign(design);
      observer.disconnect();
    }, { threshold: 0.18 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [design]);

  function replayMotion() {
    transition.current?.scrollIntoView({ block: "start", behavior: "instant" });
    setVisibleDesign(design);
    setReplay((value) => value + 1);
  }

  return (
    <div className={`${heroStyles.theme} ${styles.preview}`}>
      <header className={styles.picker}>
        <div className={homeStyles.wrap}>
          <div className={styles.pickerHeading}>
            <h1>How it works concepts</h1>
            <Link href="/" className={styles.pickerLink}>Current homepage <FiArrowUpRight aria-hidden="true" /></Link>
          </div>
          <div className={styles.controls}>
            <nav className={styles.choices} aria-label="Process designs">
              {concepts.map((name, index) => (
                <Link key={name} href={`/process-preview?design=${index + 1}#transition`} prefetch={false} aria-current={design === index + 1 ? "page" : undefined}>
                  <span>{index + 1}</span> {name}
                </Link>
              ))}
            </nav>
            <button type="button" onClick={replayMotion} className={styles.replay}><FiRotateCcw aria-hidden="true" /> Replay motion</button>
          </div>
        </div>
      </header>

      <div className={homeStyles.wrap}>
        <section className={styles.catalog} aria-labelledby="preview-catalog-heading">
          <div className={styles.catalogHeading}>
            <div>
              <h2 id="preview-catalog-heading">Featured datasets</h2>
              {total > 0 && <p>{numbers.format(total)} published {total === 1 ? "dataset" : "datasets"} in the catalog</p>}
            </div>
            <Link href="/datasets" className={styles.action}>View all datasets <FiArrowRight aria-hidden="true" /></Link>
          </div>
          {children ? <div className={styles.datasetContext}>{children}</div> : <p>No featured datasets are available right now.</p>}
        </section>
        <div id="transition" ref={transition} className={styles.transition} data-motion={visibleDesign === design}>
          <Concept
            key={`${design}:${replay}`}
            steps={createProcessSteps(sample?.slug)}
            sample={sample}
            sampleSlug={sample?.slug}
            motion={visibleDesign === design}
          />
        </div>
      </div>
    </div>
  );
}

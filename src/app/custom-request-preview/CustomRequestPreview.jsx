"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  FiArrowRight, FiArrowUpRight, FiBriefcase, FiDatabase, FiFileText, FiLayers,
  FiMapPin, FiMessageCircle, FiRotateCcw, FiSliders, FiTarget,
} from "react-icons/fi";
import homeStyles from "../HomeContent.module.css";
import heroStyles from "../components/CatalogHero.module.css";
import QuoteNote, { RequestActions } from "../components/QuoteNote";
import requestStyles from "../components/QuoteNote.module.css";
import styles from "./CustomRequestPreview.module.css";

const title = "Need a custom dataset?";
const requestPath = "/custom-orders";
const contactPath = "/contact";
const briefItems = [
  { icon: FiBriefcase, title: "Industry", description: "The businesses or customers you want to reach" },
  { icon: FiMapPin, title: "Target region", description: "The countries or markets to cover" },
  { icon: FiDatabase, title: "Record count", description: "The volume you need for your project" },
];
const builderFields = [
  { name: "leadType", label: "Industry", placeholder: "Choose an industry", options: ["Retail", "Software", "Real estate", "Professional services"] },
  { name: "industry", label: "Target region", placeholder: "Choose a region", options: ["United States", "Malaysia", "Vietnam", "Singapore"] },
  { name: "quantity", label: "Record count", placeholder: "Choose a record count", options: ["10,000", "25,000", "50,000", "100,000"] },
];

function BriefCard() {
  return (
    <section className={`${styles.concept} ${styles.brief}`} aria-labelledby="request-title">
      <div className={styles.intro}>
        <h2 id="request-title">{title}</h2>
        <p>Tell us who you want to reach. We’ll review your requirements and confirm the scope and pricing.</p>
        <RequestActions />
      </div>
      <div className={styles.briefStack}>
        <div className={styles.briefSheet}>
          <h3><FiFileText aria-hidden="true" /> What to include</h3>
          <ul>
            {briefItems.map(({ title, description, icon: Icon }, index) => (
              <li key={title} style={{ "--item": index }}>
                <Icon aria-hidden="true" />
                <div><strong>{title}</strong><span>{description}</span></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function PineSpotlight() {
  return (
    <section className={`${styles.concept} ${styles.spotlight}`} aria-labelledby="request-title">
      <div className={styles.intro}>
        <h2 id="request-title">Need a <em>custom dataset?</em></h2>
        <p>Share the industries, regions, and record count you need. We’ll review what’s possible and confirm your quote.</p>
        <RequestActions />
      </div>
      <div className={styles.signal} aria-hidden="true">
        <div className={styles.signalGrid} />
        <div className={styles.signalAxis} />
        <div className={`${styles.signalNode} ${styles.signalFirst}`}><FiTarget /></div>
        <div className={`${styles.signalNode} ${styles.signalCenter}`}><FiSliders /></div>
        <div className={`${styles.signalNode} ${styles.signalLast}`}><FiLayers /></div>
      </div>
    </section>
  );
}

function TwoWays() {
  return (
    <section className={`${styles.concept} ${styles.twoWays}`} aria-labelledby="request-title">
      <div className={styles.intro}>
        <h2 id="request-title">{title}</h2>
        <p>Share a brief when you’re ready, or talk through what you need with us first.</p>
      </div>
      <div className={styles.routes}>
        <Link href={requestPath} className={styles.route} prefetch={false}>
          <span className={styles.routeIcon}><FiFileText aria-hidden="true" /></span>
          <span><strong>Start a request</strong><span>Share your audience, region, and record count for a quote.</span></span>
          <FiArrowRight aria-hidden="true" />
        </Link>
        <Link href={contactPath} className={styles.route} prefetch={false}>
          <span className={styles.routeIcon}><FiMessageCircle aria-hidden="true" /></span>
          <span><strong>Ask us a question</strong><span>Talk through availability, format, or delivery before you request.</span></span>
          <FiArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

function RequestBuilder() {
  return (
    <section className={`${styles.concept} ${styles.builder}`} aria-labelledby="request-title">
      <div className={styles.intro}>
        <h2 id="request-title">{title}</h2>
        <p>Choose a starting point. Your selections carry over to the request form, where you can edit them and add more detail.</p>
        <div className={requestStyles.actions}>
          <Link href={requestPath} className={requestStyles.secondary} prefetch={false}>Use the full request form <FiArrowUpRight aria-hidden="true" /></Link>
          <Link href={contactPath} className={requestStyles.secondary} prefetch={false}>Contact us <FiArrowUpRight aria-hidden="true" /></Link>
        </div>
      </div>
      <form className={styles.builderForm} action={requestPath} method="get" aria-label="Start your dataset brief">
        <h3>Start your dataset brief</h3>
        {builderFields.map(({ name, label, placeholder, options }) => (
          <div className={styles.builderField} key={name}>
            <label htmlFor={`brief-${name}`}>{label}</label>
            <select id={`brief-${name}`} name={name} defaultValue="" required>
              <option value="" disabled>{placeholder}</option>
              {options.map((option) => <option key={option}>{option}</option>)}
            </select>
          </div>
        ))}
        <button type="submit" className={requestStyles.primary}>Continue to request <FiArrowRight aria-hidden="true" /></button>
      </form>
    </section>
  );
}

const concepts = [
  { name: "Brief card", Component: BriefCard },
  { name: "Pine spotlight", Component: PineSpotlight },
  { name: "Two ways to start", Component: TwoWays },
  { name: "Request builder", Component: RequestBuilder },
  { name: "Quote note", Component: QuoteNote },
];

export default function CustomRequestPreview({ design, children }) {
  const stage = useRef(null);
  const { Component } = concepts[design - 1];

  function replayMotion() {
    if (!stage.current) return;
    stage.current.scrollIntoView({ behavior: "instant", block: "start" });
    for (const animation of stage.current.getAnimations({ subtree: true })) {
      animation.currentTime = 0;
      animation.play();
    }
  }

  return (
    <div className={`${heroStyles.theme} ${styles.preview}`}>
      <header className={styles.picker}>
        <div className={homeStyles.wrap}>
          <div className={styles.pickerHeading}>
            <h1>Custom dataset concepts</h1>
            <Link href="/#custom-dataset" className={requestStyles.secondary}>Current homepage <FiArrowUpRight aria-hidden="true" /></Link>
          </div>
          <div className={styles.controls}>
            <nav className={styles.choices} aria-label="Custom dataset designs">
              {concepts.map(({ name }, index) => (
                <Link key={name} href={`/custom-request-preview?design=${index + 1}#custom-request`} prefetch={false} aria-current={index + 1 === design ? "page" : undefined}>
                  <span>{index + 1}</span> {name}
                </Link>
              ))}
            </nav>
            <button type="button" className={styles.replay} onClick={replayMotion}><FiRotateCcw aria-hidden="true" /> Replay motion</button>
          </div>
        </div>
      </header>
      <div className={homeStyles.wrap}>
        <div className={styles.context}>{children}</div>
        <div id="custom-request" ref={stage} className={styles.stage}>
          <Component animateOnLoad />
        </div>
      </div>
    </div>
  );
}

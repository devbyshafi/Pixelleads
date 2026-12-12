"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  FiArrowUpRight, FiDatabase, FiFileText, FiMail,
  FiRotateCcw, FiSend,
} from "react-icons/fi";
import homeStyles from "../HomeContent.module.css";
import heroStyles from "../components/CatalogHero.module.css";
import PineMailroom, { SignupForm } from "../components/PineMailroom";
import layout from "../components/Newsletter.module.css";
import styles from "./NewsletterPreview.module.css";

const topics = ["New datasets", "Sample previews", "Catalog news"];

function InboxDigest() {
  return (
    <section className={`${layout.concept} ${styles.digest}`} aria-labelledby="newsletter-title">
      <div className={styles.intro}>
        <h2 id="newsletter-title">New datasets in your inbox.</h2>
        <p>Get updates when new datasets and sample previews are added to Pixelleads.</p>
        <SignupForm />
      </div>
      <div className={styles.digestStack}>
        <div className={styles.digestPaper}>
          <div className={styles.digestHeader}><FiMail aria-hidden="true" /><h3>Inside the newsletter</h3></div>
          <ul>
            <li><FiDatabase aria-hidden="true" /><div><strong>New datasets</strong><span>See what’s been added to the catalog.</span></div></li>
            <li><FiFileText aria-hidden="true" /><div><strong>Sample previews</strong><span>Find out when new samples are available.</span></div></li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function DispatchStrip() {
  return (
    <section className={`${layout.concept} ${styles.strip} ${styles.concept}`} aria-labelledby="newsletter-title">
      <div className={styles.stripLead}>
        <div className={styles.stripIcon} aria-hidden="true"><FiSend /></div>
        <div className={styles.intro}>
          <h2 id="newsletter-title">Pixelleads newsletter</h2>
          <p>Get new dataset releases and sample updates.</p>
        </div>
      </div>
      <SignupForm />
    </section>
  );
}

function ChooseUpdates() {
  return (
    <section className={`${layout.concept} ${styles.preferences}`} aria-labelledby="newsletter-title">
      <div className={styles.intro}>
        <h2 id="newsletter-title">Choose your <em>updates.</em></h2>
        <p>Pick what you want to hear about from Pixelleads.</p>
      </div>
      <SignupForm className={styles.preferencesForm}>
        <fieldset className={styles.topicPicker}>
          <legend>Topics</legend>
          <div className={styles.topicOptions}>
            {topics.map((topic, index) => (
              <label key={topic}>
                <input type="checkbox" defaultChecked={index === 0} />
                <span>{topic}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </SignupForm>
    </section>
  );
}

function LetterFold() {
  return (
    <section className={`${layout.concept} ${styles.letter}`} aria-labelledby="newsletter-title">
      <div className={styles.envelope} aria-hidden="true"><span /><FiMail /></div>
      <div className={styles.intro}>
        <h2 id="newsletter-title">The Pixelleads <em>newsletter.</em></h2>
        <p>Discover new datasets, available samples, and updates from the catalog.</p>
      </div>
      <SignupForm />
    </section>
  );
}

const concepts = [
  { name: "Inbox digest", Component: InboxDigest },
  { name: "Pine mailroom", Component: PineMailroom },
  { name: "Dispatch strip", Component: DispatchStrip },
  { name: "Choose your updates", Component: ChooseUpdates },
  { name: "Letter fold", Component: LetterFold },
];

export default function NewsletterPreview({ design, children }) {
  const stage = useRef(null);
  const { Component } = concepts[design - 1];

  function replayMotion() {
    const element = stage.current;
    if (!element) return;
    element.scrollIntoView({ behavior: "instant", block: "start" });
    for (const animation of element.getAnimations({ subtree: true })) {
      animation.currentTime = 0;
      animation.play();
    }
  }

  return (
    <div className={`${heroStyles.theme} ${styles.preview}`}>
      <header className={styles.picker}>
        <div className={homeStyles.wrap}>
          <div className={styles.pickerHeading}>
            <h1>Newsletter concepts</h1>
            <Link href="/#custom-dataset" className={styles.jump}>Current homepage <FiArrowUpRight aria-hidden="true" /></Link>
          </div>
          <div className={styles.controls}>
            <nav className={styles.choices} aria-label="Newsletter designs">
              {concepts.map(({ name }, index) => (
                <Link key={name} href={`/newsletter-preview?design=${index + 1}#newsletter`} prefetch={false} aria-current={index + 1 === design ? "page" : undefined}>
                  <span>{index + 1}</span> {name}
                </Link>
              ))}
            </nav>
            <div className={styles.previewUtilities}>
              <span className={styles.previewNote}>Signup demo</span>
              <button type="button" className={styles.replay} onClick={replayMotion}><FiRotateCcw aria-hidden="true" /> Replay motion</button>
            </div>
          </div>
        </div>
      </header>
      <div className={homeStyles.wrap}>
        <div className={styles.context}>{children}</div>
        <div id="newsletter" ref={stage} className={styles.stage}>
          <Component />
        </div>
      </div>
    </div>
  );
}

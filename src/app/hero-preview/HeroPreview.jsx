"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FiArrowLeft, FiArrowRight, FiArrowUpRight, FiCheck, FiChevronLeft, FiChevronRight,
  FiDatabase, FiEye, FiFileText, FiPackage, FiRotateCcw, FiSearch,
} from "react-icons/fi";
import MarketCoverageHero, { CatalogActions } from "../components/MarketCoverageHero";
import SearchFirstHero from "../components/SearchFirstHero";
import heroStyles from "../components/CatalogHero.module.css";
import DatasetGridClient from "../datasets/DatasetGridClient";
import styles from "./HeroPreview.module.css";

const number = new Intl.NumberFormat("en-US");
const orderSteps = [
  { name: "Find a dataset", title: "Find the right audience.", detail: "Search the catalog by industry, market, or the type of records you need.", icon: FiSearch, href: "/datasets", action: "Browse datasets" },
  { name: "Preview the fields", title: "See what’s inside.", detail: "Open a dataset and review its available fields and sample before choosing a record count.", icon: FiEye, href: "/datasets", action: "Explore the catalog" },
  { name: "Order or request", title: "Choose your next step.", detail: "Check delivery details on a listing or tell us what you need for a custom dataset.", icon: FiPackage, href: "/custom-orders", action: "Request a dataset" },
];

function datasetHref(item) {
  return `/datasets/${encodeURIComponent(item.slug)}`;
}

function CatalogWindow({ items, total }) {
  return (
    <section className={`${heroStyles.stage} ${heroStyles.splitStage} ${styles.windowStage}`} aria-labelledby="concept-heading">
      <div className={`${heroStyles.splitCopy} ${heroStyles.intro}`}>
        <h1 id="concept-heading">Better data. <br /><em>Better outreach.</em></h1>
        <p>Explore business and consumer datasets, check available samples, and choose the data that fits your campaign.</p>
        <CatalogActions />
      </div>
      <div className={styles.windowStack}>
        <div className={styles.sheet}>
          <div className={styles.sheetHeader}>
            <span className={styles.sheetIcon}><FiDatabase aria-hidden="true" /></span>
            <div>
              <h2>Recently published</h2>
              <p>{number.format(total)} datasets in the catalog</p>
            </div>
          </div>
          <div className={styles.windowRows}>
            {items.slice(0, 3).map((item, index) => (
              <Link key={item.slug} className={styles.windowRow} style={{ "--row-index": index }} href={datasetHref(item)} prefetch={false}>
                <FiFileText aria-hidden="true" />
                <span>{item.title}</span>
                {item.totalRecords > 0 && <small>{number.format(item.totalRecords)} records</small>}
                <FiArrowUpRight aria-hidden="true" />
              </Link>
            ))}
            {!items.length && <p>The catalog is open for custom requests.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

function DatasetSpotlight({ items }) {
  const [index, setIndex] = useState(0);
  const featured = items.slice(0, 3);
  const item = featured[index];

  return (
    <section className={`${heroStyles.stage} ${heroStyles.splitStage}`} aria-labelledby="concept-heading">
      <div className={`${heroStyles.splitCopy} ${heroStyles.intro}`}>
        <h1 id="concept-heading">See the dataset <br /><em>before you buy.</em></h1>
        <p>Compare the file format, record count, and available sample. Then choose a listing or request something more specific.</p>
        <CatalogActions />
      </div>
      <div className={styles.spotlight}>
        <div className={styles.spotlightHeader}>
          <span>Featured dataset</span>
          {featured.length > 1 && (
            <div className={styles.arrows}>
              <button type="button" aria-label="Previous dataset" onClick={() => setIndex((current) => (current + featured.length - 1) % featured.length)}><FiChevronLeft aria-hidden="true" /></button>
              <span>{index + 1} / {featured.length}</span>
              <button type="button" aria-label="Next dataset" onClick={() => setIndex((current) => (current + 1) % featured.length)}><FiChevronRight aria-hidden="true" /></button>
            </div>
          )}
        </div>
        {item ? (
          <div key={item.slug} className={styles.spotlightItem} aria-live="polite">
            <FiFileText className={styles.spotlightIcon} aria-hidden="true" />
            <h2>{item.title}</h2>
            <dl>
              {item.totalRecords > 0 && <div><dt>Records</dt><dd>{number.format(item.totalRecords)}</dd></div>}
              <div><dt>Format</dt><dd>{item.fileExt}</dd></div>
            </dl>
            <Link href={item.sampleUrl ? `${datasetHref(item)}?preview=1` : datasetHref(item)} className={styles.spotlightLink} prefetch={false}>
              {item.sampleUrl ? "Preview dataset" : "View dataset"} <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <p className={styles.spotlightItem}>Browse the catalog or tell us which data you need.</p>
        )}
      </div>
    </section>
  );
}

function OrderJourney() {
  const [active, setActive] = useState(0);
  const step = orderSteps[active];
  const Icon = step.icon;

  return (
    <section className={`${heroStyles.stage} ${styles.journeyStage}`} aria-labelledby="concept-heading">
      <div className={`${styles.journeyCopy} ${heroStyles.intro}`}>
        <h1 id="concept-heading">From search to <em>delivery.</em></h1>
        <p>See how to find, preview, and order a Pixelleads dataset.</p>
      </div>
      <div className={styles.journeyDesk}>
        <div className={styles.stepList} aria-label="Order steps">
          {orderSteps.map(({ name, icon: StepIcon }, index) => (
            <button type="button" key={name} aria-pressed={index === active} onClick={() => setActive(index)}>
              <StepIcon aria-hidden="true" />
              <span>{name}</span>
              {index < active ? <FiCheck className={styles.stepStatus} aria-hidden="true" /> : <FiChevronRight className={styles.stepStatus} aria-hidden="true" />}
            </button>
          ))}
        </div>
        <div className={styles.stepDetail} key={active} aria-live="polite">
          <Icon className={styles.detailIcon} aria-hidden="true" />
          <h2>{step.title}</h2>
          <p>{step.detail}</p>
          <Link className={heroStyles.textLink} href={step.href}>{step.action} <FiArrowRight aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

const designs = [
  { name: "Catalog window", component: CatalogWindow },
  { name: "Search first", component: SearchFirstHero },
  { name: "Market coverage", component: MarketCoverageHero },
  { name: "Dataset spotlight", component: DatasetSpotlight },
  { name: "Order journey", component: OrderJourney },
];

export default function HeroPreview({ design, items, total }) {
  const [replay, setReplay] = useState(0);
  const Concept = designs[design - 1].component;

  return (
    <div className={`${heroStyles.theme} ${styles.previewPage}`}>
      <div className={styles.comparisonBar}>
        <div className={styles.barHeading}>
          <h2>Homepage hero concepts</h2>
          <Link href="/" className={heroStyles.textLink}><FiArrowLeft aria-hidden="true" /> Current homepage</Link>
        </div>
        <div className={styles.controls}>
          <nav className={styles.choices} aria-label="Hero designs">
            {designs.map((option, index) => (
              <Link key={option.name} href={`/hero-preview?design=${index + 1}`} scroll={false} prefetch={false} aria-current={index + 1 === design ? "page" : undefined}>
                <span>{index + 1}</span>{option.name}
              </Link>
            ))}
          </nav>
          <button type="button" className={styles.replay} onClick={() => setReplay((value) => value + 1)}>
            <FiRotateCcw aria-hidden="true" /> Replay motion
          </button>
        </div>
      </div>
      <Concept key={`${design}:${replay}`} items={items} total={total} />
      <section className={styles.featured} aria-labelledby="preview-featured-heading">
        <div className={styles.featuredHeader}>
          <div>
            <h2 id="preview-featured-heading">Featured datasets</h2>
            <p>{number.format(total)} published datasets in the catalog</p>
          </div>
          <Link href="/datasets" className={heroStyles.textLink}>View all datasets <FiArrowRight aria-hidden="true" /></Link>
        </div>
        <DatasetGridClient items={items} featured />
      </section>
    </div>
  );
}

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { toDatasetCard } from "@/server/catalog/cards.mjs";
import ConnectedPath from "./components/ConnectedPath";
import PineMailroom from "./components/PineMailroom";
import { subscribeToNewsletter } from "./newsletter-actions";
import QuoteNote from "./components/QuoteNote";
import SearchFirstHero from "./components/SearchFirstHero";
import DatasetGridClient from "./datasets/DatasetGridClient";
import styles from "./HomeContent.module.css";

const wholeNumber = new Intl.NumberFormat("en-US");

export default function HomeContent({ datasets, catalogCount }) {
  const featuredCards = datasets.map(toDatasetCard);
  const sample = featuredCards.findLast((item) => item.sampleUrl);

  return (
    <div className={styles.home}>
      <div className={`${styles.wrap} ${styles.heroWrap}`}>
        <SearchFirstHero />
      </div>

      <section id="catalog" className={`${styles.section} ${styles.featured}`} aria-labelledby="featured-heading">
        <div className={styles.wrap}>
          <div className={styles.sectionHeader}>
            <div>
              <h2 id="featured-heading">Featured datasets</h2>
              {catalogCount > 0 && <p>{wholeNumber.format(catalogCount)} published {catalogCount === 1 ? "dataset" : "datasets"} in the catalog</p>}
            </div>
            <Link href="/datasets" className={styles.textLink}>View all datasets <FiArrowRight aria-hidden="true" /></Link>
          </div>
          {featuredCards.length ? (
            <DatasetGridClient items={featuredCards} featured />
          ) : (
            <div className={styles.empty}>
              <p>No featured datasets are available right now.</p>
              <Link href="/custom-orders" className={styles.textLink}>Request a dataset <FiArrowRight aria-hidden="true" /></Link>
            </div>
          )}
        </div>
      </section>

      <div className={styles.process}>
        <div className={styles.wrap}>
          <ConnectedPath sampleSlug={sample?.slug} />
        </div>
      </div>

      <div className={styles.support}>
        <div className={styles.wrap}>
          <QuoteNote />
          <div id="newsletter" className={styles.newsletter}>
            <PineMailroom subscribeAction={subscribeToNewsletter} />
          </div>
        </div>
      </div>
    </div>
  );
}

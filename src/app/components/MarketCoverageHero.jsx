import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiMapPin } from "react-icons/fi";
import heroStyles from "./CatalogHero.module.css";
import styles from "./MarketCoverageHero.module.css";

const markets = [
  { label: "United States", query: "USA", position: "america" },
  { label: "Vietnam", query: "Vietnam", position: "vietnam" },
  { label: "Malaysia", query: "Malaysia", position: "malaysia" },
];

export function CatalogActions({ primary = "Browse datasets" }) {
  return (
    <div className={heroStyles.actions}>
      <Link href="/datasets" className={heroStyles.primary}>
        {primary} <FiArrowRight aria-hidden="true" />
      </Link>
      <Link href="/custom-orders" className={heroStyles.secondary}>Custom request</Link>
    </div>
  );
}

export default function MarketCoverageHero() {
  return (
    <section className={`${heroStyles.theme} ${heroStyles.stage} ${heroStyles.splitStage} ${styles.marketStage}`} aria-labelledby="market-hero-heading">
      <div className={`${heroStyles.splitCopy} ${heroStyles.intro}`}>
        <h1 id="market-hero-heading">Find data for the <br /><em>markets you serve.</em></h1>
        <p>Explore the catalog by market, review the sample fields, and narrow your search to the audience you need.</p>
        <CatalogActions primary="Browse all datasets" />
      </div>
      <div className={styles.marketVisual}>
        <div className={styles.globe} aria-hidden="true">
          <i /><i /><i /><b /><b />
        </div>
        <div className={styles.globeOrbit} aria-hidden="true" />
        <nav className={styles.marketLinks} aria-label="Markets in the catalog">
          {markets.map(({ label, query, position }) => (
            <Link key={query} className={styles[position]} href={{ pathname: "/datasets", query: { q: query } }} prefetch={false}>
              <FiMapPin aria-hidden="true" />{label}<FiArrowUpRight aria-hidden="true" />
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}

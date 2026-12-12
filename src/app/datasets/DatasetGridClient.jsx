import { CatalogLink as Link, FeaturedGrid } from "./CatalogControls";
import { resultsQuery } from "./paths";
import { FiArrowRight, FiDatabase, FiEye } from "react-icons/fi";
import { formatDatasetPrice } from "@/lib/dataset-pricing";
import {SaveButtons} from "./MarketControls";
import FeaturedDatasetCard from "./FeaturedDatasetCard";
import styles from "./catalog.module.css";

export default function DatasetGridClient({ items, featured = false, filters }) {
  if (featured || filters) {
    const context = filters ? ["from=catalog", resultsQuery(filters)].filter(Boolean).join("&") : "";
    const cards = items.map(item => (
      <FeaturedDatasetCard key={item.slug} item={item} catalogContext={context} />
    ));
    return featured
      ? <FeaturedGrid count={items.length}>{cards}</FeaturedGrid>
      : <div className={`${styles.grid} ${styles.archiveGrid}`}>{cards}</div>;
  }
  const cards = items.map((item) => {
    const start = item.options[0];
    const href = "/datasets/" + encodeURIComponent(item.slug);
    return (
      <article key={item.slug} className={styles.card}>
        <div className={styles.format}>
          <span><FiDatabase aria-hidden="true" /> {item.type}</span>
          {item.fileExt && <span>{item.fileExt}</span>}
        </div>
        <h2><Link href={href}>{item.title}</Link></h2>
        <p className={styles.sample}>
          {item.sampleRows ? `${item.sampleRows.toLocaleString("en-US")} sample rows` : item.sampleUrl ? "Masked sample" : "Sample unavailable"}
          {item.fields > 0 && ` · ${item.fields} fields`}
        </p>
        {item.sampleColumns?.length > 0 && (
          <p className={styles.glance} title={item.sampleColumns.slice(0, 5).join(", ")}>
            {item.sampleColumns.slice(0, 3).join(" · ")}
            {item.sampleColumns.length > 3 && " +" + (item.sampleColumns.length - 3)}
          </p>
        )}
        <div className={styles.offer}>
          {start ? <>
            <strong>{formatDatasetPrice(start.amount, item.currency)}</strong>
            <span>for {start.records.toLocaleString("en-US")} records</span>
          </> : <strong>Price on request</strong>}
        </div>
        <p className={styles.delivery}>{start ? (item.readyQuantity === start.records ? "Download after payment review" : "Prepared after payment review") : "Request a quote for your quantity"}</p>
        <div className={styles.actions}>
          <Link href={href}>View dataset <FiArrowRight aria-hidden="true" /></Link>
          {item.sampleUrl && <Link href={href + "?preview=1#preview-section"}><FiEye aria-hidden="true" /> Preview sample</Link>}
        </div>
        <SaveButtons slug={item.slug} />
      </article>
    );
  });
  return <div className={styles.grid}>{cards}</div>;
}

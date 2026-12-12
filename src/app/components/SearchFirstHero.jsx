import { SearchForm, CatalogLink as Link } from "../datasets/CatalogControls";
import { FiArrowRight, FiArrowUpRight, FiSearch } from "react-icons/fi";
import { Suggest } from "../datasets/MarketControls";
import heroStyles from "./CatalogHero.module.css";
import styles from "./SearchFirstHero.module.css";

const suggestions = ["USA", "Vietnam", "Fashion", "Malaysia"];

export default function SearchFirstHero() {
  return (
    <section className={`${heroStyles.theme} ${heroStyles.stage} ${styles.searchStage}`} aria-labelledby="search-hero-heading">
      <div className={`${styles.searchCopy} ${heroStyles.intro}`}>
        <h1 id="search-hero-heading">What data are you <br /><em>looking for?</em></h1>
        <p>Search by industry, region, or dataset name. Open a listing to see the available fields and pricing.</p>
      </div>
      <div className={styles.searchGroup}>
        <SearchForm className={styles.searchForm}>
          <FiSearch aria-hidden="true" />
          <Suggest aria-label="Dataset name, industry, or region" placeholder="Try “Vietnam”" />
          <button className={heroStyles.primary} type="submit">Search <FiArrowRight aria-hidden="true" /></button>
        </SearchForm>
        <div className={styles.quickLinks} role="group" aria-label="Suggested searches">
          {suggestions.map((query) => (
            <Link key={query} href={{ pathname: "/datasets", query: { q: query } }} prefetch={false}>{query}</Link>
          ))}
        </div>
        <Link className={heroStyles.textLink} href="/custom-orders">
          Request a custom dataset <FiArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

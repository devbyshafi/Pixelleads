import { CatalogLink as Link, SearchForm, Refinements } from "./CatalogControls";
import { resultsPath } from "./paths";
import { FiSearch } from "react-icons/fi";
import { getPublishedDatasetPage } from "@/server/catalog/service.mjs";
import { toDatasetCard } from "@/server/catalog/cards.mjs";
import DatasetGridClient from "./DatasetGridClient";
import { ShelfNav, Suggest } from "./MarketControls";
import { countryName, countryIn } from "@/lib/market.mjs";
import styles from "./catalog.module.css";

export const metadata = {
  title: "Datasets",
  description: "Search datasets by name, industry or region. Compare record quantities and prices, preview masked samples and review delivery details.",
  alternates: { canonical: "https://pixelleads.store/datasets" },
};
export const dynamic = "force-dynamic";

const sorts = { recent: "Newest", oldest: "Oldest", name: "Name A–Z", "price-asc": "Lowest price", "price-desc": "Highest price" };

export default async function DatasetsPage({ searchParams }) {
  const params = await searchParams;
  const q = String(params.q || "").trim().slice(0,100);
  const tag = String(params.tag || "").trim();
  const sort = Object.hasOwn(sorts, params.sort) ? String(params.sort) : "recent";
  const extra=Object.fromEntries(["country","industry","audience","format","budget"].map(key=>[key,String(params[key]||"").slice(0,80)]));
  const refined=Object.values(extra).some(Boolean);
  const { datasets, total, totalPages, page, tags, facets, approximate } = await getPublishedDatasetPage({
    ...extra,
    query: q, tag, sort, page: Math.max(1, parseInt(params.page, 10) || 1), pageSize: 12, includeTags: true,
  });
  const href = (target) => resultsPath({ q, tag, sort, ...extra, page: target });
  return (
    <div data-market-count={total} className={`pl-page max-w-[91rem] ${styles.catalog}`}>
      <div className={styles.header}>
        <div>
          <h1>Datasets</h1>
          <p>{total.toLocaleString("en-US")} {total === 1 ? "dataset" : "datasets"}{q ? ` matching “${q}”` : tag ? ` in ${tag}` : " in the catalog"}</p>
        </div>
        <ShelfNav/>
        {(q || tag || refined || sort !== "recent") && <Link href="/datasets" className="pl-link text-sm">Clear filters</Link>}
      </div>
      {approximate&&<p className="pt-2 text-sm">Showing similar matches for your search.</p>}
      <SearchForm catalog={href(page)} key={href(page)} className={styles.filters}>
        <div><label htmlFor="catalog-query" className="pl-label">Search datasets</label>
          <Suggest className="pl-input" id="catalog-query" placeholder="Name or region" defaultValue={q} /></div>
        <Refinements active={!!tag || refined || sort !== "recent"}>
          {Object.entries({country:"Country",industry:"Industry",audience:"Audience",format:"File format",budget:"Starting price"}).map(([key,label])=>
            <label key={key}><span className="pl-label">{label}</span>
              <select className="pl-input" name={key} defaultValue={extra[key]}>
                <option value="">All</option>
                {key==="budget"?[30,75,100,200].map(v=><option value={v} key={v}>Up to ${v}</option>)
                  :facets[key].map(({value,count})=><option key={value} value={value}>{key==="country"?countryName(value):value} ({count})</option>)}
              </select>
            </label>)}
          <label><span className="pl-label">Category</span>
            <select name="tag" className="pl-input" defaultValue={tag}>
              <option value="">All categories</option>
              {[...new Set([...tags, tag])].filter(Boolean).map((value) => <option value={value} key={value}>{value}</option>)}
            </select></label>
          <label><span className="pl-label">Sort by</span>
            <select name="sort" className="pl-input" defaultValue={sort}>
              {Object.entries(sorts).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
            </select></label>
        </Refinements>
        <button type="submit" className="btn btn-primary"><FiSearch aria-hidden="true" />Search</button>
      </SearchForm>
      {datasets.length ? <DatasetGridClient items={datasets.map(toDatasetCard)} filters={{ q, tag, sort, page,...extra }} /> : (
        <div className="pl-panel"><h2 className="text-xl font-bold">No matching datasets</h2>
          <p className="mt-2">Try a different search or <Link className="pl-link" href={{pathname:"/custom-orders",query:{industry:countryName(extra.country || countryIn(q))+":"+(extra.industry || q.replaceAll(":"," "))}}}>request a custom dataset</Link>.</p>
          <Link href="/datasets" className="btn btn-primary mt-5">Browse all datasets</Link>
        </div>
      )}
      {totalPages > 1 && <nav aria-label="Catalog pages" className={styles.paging}>
        {page > 1 && <Link href={href(page - 1)} prefetch={false}>Previous</Link>}
        <span>Page {page} of {totalPages}</span>
        {page < totalPages && <Link href={href(page + 1)} prefetch={false}>Next</Link>}
      </nav>}
    </div>
  );
}

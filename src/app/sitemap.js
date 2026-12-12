// src/app/sitemap.js
// Next.js App Router dynamic sitemap generator
// https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap

import { collections, listPublishedDatasetSlugs } from "@/server/catalog/service.mjs";

export const dynamic = "force-dynamic";

const BASE_URL = "https://pixelleads.store";

export default async function sitemap() {
  // ── Static pages ──────────────────────────────────────────────
  const staticPages = [
    { url: BASE_URL+"/explore",changeFrequency:"weekly",priority:0.8 },
    { url: BASE_URL, changeFrequency: "daily", priority: 1.0 },
    { url: `${BASE_URL}/datasets`, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE_URL}/pricing`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/faq`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/contact`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/custom-orders`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/terms`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/refund`, changeFrequency: "yearly", priority: 0.3 },
  ].map((page) => ({
    ...page,
    lastModified: new Date(),
  }));

  // ── Dynamic dataset pages ─────────────────────────────────────
  let datasetPages = [];
  try {
    const datasets = await listPublishedDatasetSlugs();
    const groups=await collections();
    for(const [kind,entries] of Object.entries(groups)) for(const entry of entries)
      staticPages.push({url:BASE_URL+"/explore/"+kind+"/"+entry.slug,changeFrequency:"weekly",priority:0.7});
    datasetPages = datasets.map((dataset) => ({
      url: `${BASE_URL}/datasets/${encodeURIComponent(dataset.slug)}`,
      lastModified: dataset.updatedAt,
      changeFrequency: "weekly",
      priority: 0.6,
    }));
  } catch {
    // Keep the static routes discoverable during a database outage.
    console.warn("[sitemap] Could not fetch datasets — returning static pages only.");
  }

  return [...staticPages, ...datasetPages];
}

import { matches, searchTerms, countryName, slugOf } from "../../lib/market.mjs";
import { cachedIndex } from "./cache.mjs";
import prisma from "../prisma.mjs";
import { serializeCatalogDataset } from "./serializer.mjs";
import { publicPreview } from "./public-preview.mjs";

const activePrice = {
  where: { isActive: true },
  orderBy: [{ createdAt: "desc" }, { id: "desc" }],
  take: 1,
  select: { id: true, amount: true, currency: true },
};

const fileMetadata = {
  storageDriver: true,
  id: true,
  originalName: true,
  mimeType: true,
  sizeBytes: true,
};

const summarySelect = {
  country:true, industry:true, audience:true, displayName:true, pricingGroup:true,
  pricingTier:true, verifiedAt:true, featuredRank:true,
  id: true,
  slug: true,
  title: true,
  subtitle: true,
  description: true,
  tags: true,
  status: true,
  publishedAt: true,
  currentVersionId: true,
  prices: activePrice,
  currentVersion: {
    select: {
      id: true,
      version: true,
      previewStatus: true,
      rowCount: true,
      columnCount: true,
      sheetCount: true,
      createdAt: true,
      sourceFile: { select: fileMetadata },
      sampleFileId: true,
      sampleFile: { select: fileMetadata },
      previews: {
        where: { status: "READY" }, orderBy: { createdAt: "desc" }, take: 1,
        select: { status: true, rowCount: true, columnCount: true },
      },
    },
  },
};

const detailedSelect = {
  ...summarySelect,
  currentVersion: {
    select: {
      ...summarySelect.currentVersion.select,
      previews: {
        where: { status: "READY" },
        orderBy: { createdAt: "desc" },
        take: 1,
        select: { id: true, status: true, rowCount: true, columnCount: true, columns: true, rows: true },
      },
    },
  },
};

// Listing details need safe headings only. Fetch rows on preview, not on navigation.
const fieldsSelect = {
  ...summarySelect,
  currentVersion: { select: {
    ...summarySelect.currentVersion.select,
    previews: {
      ...summarySelect.currentVersion.select.previews,
      select: { status: true, rowCount: true, columnCount: true, columns: true },
    },
  } },
};

const recentOrder = [
  { publishedAt: { sort: "desc", nulls: "last" } },
  { updatedAt: "desc" },
  { id: "asc" },
];

function publishedWhere() { return {status:"PUBLISHED"}; }

function extension(row) {
  return (row.sampleFile || row.sourceFile)?.originalName?.split(".").pop()?.toUpperCase() || "";
}
export async function marketIndex(){
  return cachedIndex(async () => {
    const raw = await prisma.dataset.findMany({ where:publishedWhere(), select:fieldsSelect,orderBy:recentOrder });
    const data=raw.map(serializeCatalogDataset);
    const tokens = data.map((row,i) => searchTerms([row.title,raw[i].title,row.slug, countryName(row.country),
      row.industry,row.audience,...row.tags,...row.sampleColumns,extension(row)].join(" ")));
    const counts = (get) => {
      const map=new Map();
      for (const row of data) { const key=get(row); if(key) map.set(key,(map.get(key)||0)+1); }
      return [...map].sort(([a],[b])=>a.localeCompare(b)).map(([value,count])=>({value,count}));
    };
    return { data, tokens, facets:{
      country:counts(d=>d.country).sort((a,b)=>countryName(a.value).localeCompare(countryName(b.value))),
      industry:counts(d=>d.industry), format:counts(extension), audience:counts(d=>d.audience),
    }};
  });
}

export async function listPublishedDatasets({ query = "", limit = 24, includePreview = true } = {}) {
  const take = Number.isFinite(limit) ? Math.min(Math.max(Math.trunc(limit), 1), 100) : 24;
  const {datasets} = await getPublishedDatasetPage({query,pageSize:take});
  if(!includePreview || !datasets.length) return datasets;
  const rows=await prisma.dataset.findMany({where:{status:"PUBLISHED",id:{in:datasets.map(d=>d.id)}},select:detailedSelect});
  const indexed=new Map(rows.map(d=>[d.id,serializeCatalogDataset(d)]));
  return datasets.map(d=>indexed.get(d.id)).filter(Boolean);
}

export async function getPublishedDatasetPage({
  query = "", tag = "", sort = "recent", page = 1, pageSize = 30, includeTags = false,
  country="", industry="", audience="", format="", budget="", featured=false,
} = {}) {
  const { data, tokens, facets }=await marketIndex();
  const terms = searchTerms(String(query).slice(0,100));
  const tagSet = new Set();
  const filter = loose => data.filter((d, i) => {
    if (terms.length && !matches(terms, tokens[i], loose)) return false;
    if (includeTags) d.tags.forEach(t=>tagSet.add(t));
    return (!tag || d.tags.includes(tag)) && (!country || d.country===country) &&
      (!industry || d.industry===industry) && (!audience || d.audience===audience) &&
      (!format || extension(d)===format) && (!budget || d.price?.amount<=Number(budget));
  });
  let rows=filter(false);
  const relaxed=terms.length>0 && rows.length===0;
  if (relaxed) rows=filter(true);
  if (featured) {
    const first=rows.filter(r=>!r.featuredRank);
    const slots=Array.from({length:6},(_,i)=>rows.find(d=>d.featuredRank===i+1)||first.shift()).filter(Boolean);
    rows=[...slots,...first];
  } else if(sort==="oldest") rows.reverse();
  else if(sort==="name") rows.sort((a,b)=>a.title.localeCompare(b.title));
  else if(sort==="price-asc"||sort==="price-desc") rows.sort((a,b)=>((a.price?.amount||0)-(b.price?.amount||0))*(sort==="price-asc"?1:-1));
  else if(terms.length) {
    const rank=new Map(rows.map(d=>[d.id,searchTerms(d.title).filter(t=>terms.includes(t)).length]));
    rows.sort((a,b)=>rank.get(b.id)-rank.get(a.id));
  }
  const total=rows.length, totalPages=Math.max(1,Math.ceil(total/pageSize));
  const currentPage=Math.min(totalPages,Math.max(1,Math.trunc(page)||1));
  const skip=(currentPage-1)*pageSize;
  return { datasets:rows.slice(skip,skip+pageSize), total,totalPages,page:currentPage, tags:[...tagSet].sort(),facets, approximate:relaxed&&!!total };
}

export async function collections() {
  const {facets}=await marketIndex();
  return {
    country:facets.country.map(({value,count})=>({value,count,name:countryName(value),slug:slugOf(countryName(value))})).filter(i=>i.slug),
    industry:facets.industry.map(({value,count})=>({value,count,name:value,slug:slugOf(value)})).filter(i=>i.slug)
  };
}

export async function listPublishedDatasetSlugs() {
  return prisma.dataset.findMany({
    where: publishedWhere(),
    select: { slug: true, updatedAt: true },
  });
}

export async function getPublishedDatasetBySlug(slug, { includePreview = true, includeColumns = false } = {}) {
  const dataset = await prisma.dataset.findFirst({
    where: {
      slug,
      status: "PUBLISHED",
    },
    select: includePreview ? detailedSelect : includeColumns ? fieldsSelect : summarySelect,
  });

  if (!dataset) return null;
  const listing = serializeCatalogDataset(dataset);
  if (includeColumns && listing.hasPreview) {
    listing.sampleColumns = publicPreview(dataset.currentVersion?.previews?.[0])?.columns || [];
  }
  return listing;
}

export async function getDatasetForAdmin(id) {
  return prisma.dataset.findUnique({
    where: { id },
    include: {
      prices: { orderBy: { createdAt: "desc" } },
      versions: {
        include: {
          sourceFile: true,
          sampleFile: true,
          previews: true,
        },
        orderBy: { version: "desc" },
      },
      currentVersion: {
        include: {
          previews: true,
        },
      },
    },
  });
}


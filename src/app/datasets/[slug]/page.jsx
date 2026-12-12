import { resultsPath } from "../paths";
import DatasetDetailClient from "./DatasetDetailClient";
import { cache } from "react";
import Reviews from "./Reviews";
import DatasetGridClient from "../DatasetGridClient";
import { countryName } from "@/lib/market.mjs";
import { marketIndex, getPublishedDatasetBySlug } from "@/server/catalog/service.mjs";
import { notFound } from "next/navigation";
import { toDatasetCard } from "@/server/catalog/cards.mjs";
import JsonLd from "../../components/JsonLd";

export const dynamic = "force-dynamic";

const getDataset = cache((slug) => getPublishedDatasetBySlug(slug, { includePreview: false, includeColumns: true }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const dataset = await getDataset(slug);
  if (!dataset) return {};

  const title = `${dataset.title} — Dataset`;
  const images=["https://pixelleads.store/datasets/"+encodeURIComponent(dataset.slug)+"/share"];
  const description = dataset.description?.slice(0,165) || `Check ${dataset.title} sample availability, compare purchase quantities and prices, and review delivery after manual payment verification.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website", images,
      url: `https://pixelleads.store/datasets/${encodeURIComponent(dataset.slug)}`,
      siteName: "Pixelleads",
    },
    twitter: {
      card: "summary_large_image", images,
      title,
      description,
    },
    alternates: {
      canonical: `https://pixelleads.store/datasets/${encodeURIComponent(dataset.slug)}`,
    },
  };
}


export default async function DatasetPage({ params, searchParams }) {
  const [{ slug }, filters] = await Promise.all([params, searchParams]);
  const dataset = await getDataset(slug);

  if (!dataset) {
    notFound();
  }

  const clientDataset = { ...toDatasetCard(dataset), sampleColumns: dataset.sampleColumns || [] };

  const index=await marketIndex();
  const score=d=>(d.country&&d.country===dataset.country?3:0)+(d.industry&&d.industry===dataset.industry?4:0)+(d.audience&&d.audience===dataset.audience?1:0);
  const related=index.data.filter(d=>d.id!==dataset.id && score(d)>0).sort((a,b)=>score(b)-score(a)).slice(0,3);
  const datasetSchema={
    "@type":"Dataset",name:dataset.title,description:dataset.description,
    url:"https://pixelleads.store/datasets/"+encodeURIComponent(dataset.slug),
    creator:{"@type":"Organization",name:"Pixelleads"},
    isAccessibleForFree:false,
    ...(dataset.country?{spatialCoverage:countryName(dataset.country)}:{}),
    ...(dataset.sampleColumns?.length?{variableMeasured:dataset.sampleColumns}:{}),
    keywords:[dataset.industry,dataset.audience,...dataset.tags].filter(Boolean)
  };
  const productSchema = {
    "@type": "Product",
    name: dataset.title,
    description: dataset.description || `${dataset.title} dataset from Pixelleads`,
    brand: {
      "@type": "Brand",
      name: "Pixelleads",
    },
    category: "Dataset",
    ...(dataset.price?.amount && {
      offers: {
        "@type": "Offer",
        price: clientDataset.options[0].amount,
        priceCurrency: dataset.price.currency || "USD",
        
        seller: {
          "@type": "Organization",
          name: "Pixelleads",
        },
      },
    }),
  };

  const breadcrumbSchema = {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://pixelleads.store",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Datasets",
        item: "https://pixelleads.store/datasets",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: dataset.title,
        item: `https://pixelleads.store/datasets/${encodeURIComponent(dataset.slug)}`,
      },
    ],
  };

  return (
    <div className="w-full bg-transparent text-[var(--text)] transition-colors">
      <JsonLd data={datasetSchema}/>
      <JsonLd data={productSchema} />
      <JsonLd data={breadcrumbSchema} />
      <DatasetDetailClient
        key={JSON.stringify([dataset.slug, filters?.records, filters?.preview])}
        dataset={clientDataset} autoPreview={filters?.preview === "1"}
        selectedRecords={Number(filters?.records) || null}
        back={filters?.from === "catalog" ? resultsPath(filters) : null}
      />
      <div className="pl-page max-w-6xl !pt-0">
        <Reviews id={dataset.id} slug={dataset.slug}/>
        {related.length>0&&<section className="mt-10"><h2 className="mb-5 text-2xl font-extrabold">Related datasets</h2><DatasetGridClient items={related.map(toDatasetCard)}/></section>}
      </div>
    </div>
  );
}


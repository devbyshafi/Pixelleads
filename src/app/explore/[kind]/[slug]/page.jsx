import {cache} from "react";
import Link from "next/link";
import {notFound} from "next/navigation";
import {collections,getPublishedDatasetPage} from "@/server/catalog/service.mjs";
import {toDatasetCard} from "@/server/catalog/cards.mjs";
import DatasetGridClient from "@/app/datasets/DatasetGridClient";
import {ShelfNav} from "@/app/datasets/MarketControls";
import JsonLd from "@/app/components/JsonLd";

export const dynamic="force-dynamic";
const group=cache(async(kind,slug)=>{
  if(!["country","industry"].includes(kind))return null;
  return (await collections())[kind].find(e=>e.slug===slug);
});
export async function generateMetadata({params}){
  const {kind,slug}=await params;
  const info=await group(kind,slug);
  if(!info)return {};
  return {title:info.name+" datasets",description:"Browse "+info.name+" datasets on Pixelleads. Check available fields, preview masked samples and compare record quantities and prices.",alternates:{canonical:"https://pixelleads.store/explore/"+kind+"/"+slug}};
}
export default async function Page({params,searchParams}){
  const {kind,slug}=await params;
  const info=await group(kind,slug);
  if(!info)notFound();
  const {datasets,total,totalPages,page}=await getPublishedDatasetPage({[kind]:info.value,page:Number((await searchParams).page),pageSize:12});
  return <div className="pl-page max-w-7xl">
    <JsonLd data={{"@type":"CollectionPage",name:info.name+" datasets",mainEntity:{"@type":"ItemList",itemListElement:datasets.map((d,i)=>({"@type":"ListItem",position:(page-1)*12+i+1,name:d.title,url:"https://pixelleads.store/datasets/"+d.slug}))}}}/>
    <Link href="/explore" className="pl-link">← Explore the catalog</Link>
    <h1 className="my-4">{info.name} datasets</h1>
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <Link className="pl-link" href={{pathname:"/datasets",query:{[kind]:info.value}}}>Filter {total} {total===1?"listing":"listings"} →</Link><ShelfNav/>
    </div>
    <DatasetGridClient items={datasets.map(toDatasetCard)}/>
    {totalPages>1&&<nav aria-label="Collection pages" className="mt-6 flex justify-center gap-5">{page>1&&<Link href={"?page="+(page-1)}>Previous</Link>} {page} / {totalPages} {page<totalPages&&<Link href={"?page="+(page+1)}>Next</Link>}</nav>}
  </div>;
}

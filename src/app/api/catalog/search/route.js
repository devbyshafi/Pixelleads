import { getPublishedDatasetPage, marketIndex } from "@/server/catalog/service.mjs";
import { toDatasetCard } from "@/server/catalog/cards.mjs";
import { formatDatasetPrice } from "@/lib/dataset-pricing";
export async function GET(request){
  const query=new URL(request.url).searchParams.get("q")?.slice(0,100)?.trim();
  if(!query||query.length<2)return Response.json({items:[]});
  const {datasets}=await getPublishedDatasetPage({query,pageSize:5});
  return Response.json({items:datasets.map(d=>({title:d.title,slug:d.slug,price:d.price?formatDatasetPrice(d.price.amount,d.price.currency):""}))});
}
export async function POST(request){
  const slugs=await request.json().catch(()=>null);
  if(!Array.isArray(slugs)||slugs.length>40||slugs.some(v=>typeof v!=="string"||v.length>160))return Response.json({items:[]},{status:400});
  const {data}=await marketIndex();
  return Response.json({items:[...new Set(slugs)].map(slug=>data.find(d=>d.slug===slug)).filter(Boolean).map(toDatasetCard)});
}

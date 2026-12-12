import {collections} from "@/server/catalog/service.mjs";
import MarketMap from "./MarketMap";
import Link from "next/link";
export const dynamic="force-dynamic";
export const metadata={title:"Explore datasets by country and industry",description:"Explore the Pixelleads catalog on a world map. Compare listings by market, industry and sample fields.",alternates:{canonical:"https://pixelleads.store/explore"}};
export default async function Page(){
  const groups=await collections();
  return <div className="pl-page max-w-7xl"><Link href="/datasets" className="pl-link">← All datasets</Link>
    <h1 className="mt-4">Explore the catalog</h1>
    <p className="mt-3 text-sm text-[var(--pl-quiet)]">Collections use listing names and catalog labels. Check the sample for exact coverage.</p><MarketMap groups={groups}/></div>;
}

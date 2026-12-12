import Link from "next/link";
import {Library} from "../datasets/MarketControls";
export const metadata={title:"Your datasets",robots:{index:false,follow:false}};
const titles={saved:"Saved datasets",compare:"Compare datasets",recent:"Recently viewed"};
export default async function Page({searchParams}){
  const {tab}=await searchParams;
  const key=Object.hasOwn(titles,tab)?String(tab):"saved";
  return <div className="pl-page max-w-7xl"><h1>{titles[key]}</h1>
    <nav className="my-6 flex flex-wrap gap-4 text-sm font-bold" aria-label="Your lists">{Object.keys(titles).map(k=><Link key={k} aria-current={key===k?"page":undefined} className={k===key?"underline underline-offset-4":"pl-link"} href={"/library?tab="+k}>{titles[k]}</Link>)}<Link className="pl-link" href="/datasets">Browse catalog →</Link></nav>
    <Library key={key} tab={key}/></div>;
}

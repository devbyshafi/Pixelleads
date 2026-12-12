"use client";

import {useState} from "react";
import Link from "next/link";
import Image from "next/image";
import {FiSearch,FiArrowUpRight} from "react-icons/fi";
import paths from "@/lib/map-paths.json";
import {matches,searchTerms} from "@/lib/market.mjs";
import s from "./map.module.css";

export default function MarketMap({groups}){
  const [kind,setKind]=useState("country");
  const [query,setQuery]=useState("");
  const [focus,setFocus]=useState("");
  const geo=kind==="country";
  const entries=groups[kind];
  const terms=searchTerms(query);
  const shown=entries.filter(e=>matches(terms,searchTerms(e.name)) || (geo && e.value===query.toUpperCase()));
  const index=new Map(shown.map(e=>[e.value,e]));
  const region=index.get(focus);
  const href=e=>"/explore/"+kind+"/"+e.slug;
  return <div className={s.wrap}>
    <div className={s.toolbar}>
      <div>{["country","industry"].map(id=><button key={id} aria-pressed={kind===id} onClick={()=>{setKind(id);setQuery("");setFocus("");}}>{id==="country"?"Countries":"Industries"} · {groups[id].length}</button>)}</div>
      <label><FiSearch/><input type="search" aria-label={geo?"Find a country":"Find an industry"} placeholder={geo?"Find a country":"Find an industry"} value={query} onChange={e=>setQuery(e.target.value)}/></label>
    </div>
    {geo&&<div className={s.map}>
      <svg viewBox="0 0 1080 435" aria-hidden="true" onMouseLeave={()=>setFocus("")}>
        {Object.entries(paths).map(([code,d])=>index.has(code)?
          <Link key={code} tabIndex={-1} prefetch={false} href={href(index.get(code))} onMouseEnter={()=>setFocus(code)}>
            <title>{index.get(code).name}</title><path d={d} className={focus===code?s.active:""}/>
          </Link>:<path key={code} d={d}/>)}
      </svg>
      <div className={s.note}>{region?<span><b>{region.name}</b> · {region.count} {region.count===1?"dataset":"datasets"}</span>:<span>Select a highlighted country or browse the list below.</span>}
        <span className={s.key}>Available</span></div>
    </div>}
    <div className={s.list}>
      {shown.map(e=><Link href={href(e)} prefetch={false} key={e.value}
        onMouseEnter={()=>setFocus(e.value)} onMouseLeave={()=>setFocus("")}>
        {geo&&<Image unoptimized width={28} height={21} src={"/flags/"+e.value.toLowerCase()+".svg"} alt=""/>}
        <strong>{e.name}</strong><span>{e.count}</span><FiArrowUpRight/>
      </Link>)}
    </div>
    {!shown.length&&<p>No matching collection. <Link className="pl-link" href={"/datasets?q="+encodeURIComponent(query)}>Search the entire catalog →</Link></p>}
  </div>;
}

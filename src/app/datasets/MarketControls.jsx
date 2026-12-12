"use client";

import { useEffect, useId, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import {notify} from "@/lib/notice.mjs";
import Link from "next/link";
import { FiArrowRight, FiCheck, FiClock, FiGlobe, FiHeart, FiColumns, FiX } from "react-icons/fi";
import { formatDatasetPrice } from "@/lib/dataset-pricing";
import { countryName } from "@/lib/market.mjs";
import RouteSkeleton from "../components/RouteSkeleton";
import { AddToCart } from "../components/CartControls";
import styles from "./market.module.css";

const prefix="pl.market.";
const memory={};
const eventName="pl-shelf";
function read(key) {
  try{return memory[key] ?? localStorage.getItem(prefix+key) ?? "[]";}catch{return memory[key] || "[]";}
}
function parse(value){
  try{const xs=JSON.parse(value);return Array.isArray(xs)?xs.filter(x=>typeof x==="string").slice(0,40):[];}catch{return [];}
}
function write(key,items){
  const value=JSON.stringify(items);
  try{localStorage.setItem(prefix+key,value);delete memory[key];}catch{memory[key]=value;}
  window.dispatchEvent(new Event(eventName));
}
function subscribe(fn){
  window.addEventListener("storage",fn);window.addEventListener(eventName,fn);
  return ()=>{window.removeEventListener("storage",fn);window.removeEventListener(eventName,fn);};
}
function useShelf(key){
  return parse(useSyncExternalStore(subscribe,()=>read(key),()=>"[]"));
}

export function Notice(){
  const [message,set]=useState("");
  useEffect(()=>{
    let timer;
    function onEvent(e){set(e.detail);clearTimeout(timer);timer=setTimeout(()=>set(""),3000);}
    window.addEventListener("pl-notice",onEvent);
    return ()=>{clearTimeout(timer);window.removeEventListener("pl-notice",onEvent);};
  },[]);
  return <div role="status" aria-live="polite">{message && <button type="button" className={styles.toast} onClick={()=>set("")}>{message} <FiX aria-label="Dismiss" /></button>}</div>;
}

export function Suggest({defaultValue="",...props}){
  const router=useRouter();
  const id=useId();
  const [text,setText]=useState(defaultValue);
  const [open,setOpen]=useState(false);
  const [results,setResults]=useState({query:"",items:[]});
  const [active,setActive]=useState(-1);
  const query=text.trim();
  const items=query===results.query && open?results.items:[];
  useEffect(()=>{
    if(!open||query.length<2) return;
    const ac=new AbortController();
    const timer=setTimeout(async()=>{
      try{
        const response=await fetch("/api/catalog/search?q="+encodeURIComponent(query),{signal:ac.signal});
        if(response.ok){const data=await response.json(); if(!ac.signal.aborted) setResults({query,items:data.items});}
      }catch{/* The regular search form stays available. */}
    },130);
    return ()=>{clearTimeout(timer);ac.abort();};
  },[query,open]);
  function choose(item){setOpen(false);router.push("/datasets/"+encodeURIComponent(item.slug));}
  return <div className={styles.suggest}>
    <input {...props} name="q" type="search" role="combobox" aria-autocomplete="list" autoComplete="off" value={text}
      maxLength={100} aria-expanded={!!items.length} aria-controls={id} aria-activedescendant={items[active]?id+active:undefined}
      onChange={e=>{setText(e.target.value);setOpen(true);setActive(-1);}}
      onFocus={()=>setOpen(true)} onBlur={()=>setOpen(false)}
      onKeyDown={event=>{
        if(event.key==="Escape"){event.preventDefault(); setOpen(false);}
        if(!items.length)return;
        if(event.key==="ArrowDown"||event.key==="ArrowUp"){
          event.preventDefault();setActive((active+(event.key==="ArrowDown"?1:active<0?0:-1)+items.length)%items.length);
        }
        if(event.key==="Enter"){
          setOpen(false);if(items[active]){event.preventDefault();choose(items[active]);}
        }
      }}/>
    <ul id={id} role="listbox" aria-label="Matching datasets" className={styles.popover} hidden={!items.length}>
      {items.map((item,i)=><li key={item.slug} id={id+i} role="option" aria-selected={i===active}
        onPointerDown={e=>e.preventDefault()} onClick={()=>choose(item)} onMouseMove={()=>setActive(i)}>
        <span>{item.title}</span><small>{item.price}</small></li>)}
    </ul>
  </div>;
}

export function ShelfNav(){
  const saved=useShelf("saved"),compare=useShelf("compare");
  return <nav className={styles.links} aria-label="Discover datasets">
    <Link href="/explore"><FiGlobe/> Explore</Link>
    <Link href="/library"><FiHeart/> Saved{saved.length?" · "+saved.length:""}</Link>
    <Link href="/library?tab=recent"><FiClock/> Recent</Link>
    <Link href="/library?tab=compare"><FiColumns/> Compare{compare.length?" · "+compare.length:""}</Link>
  </nav>;
}
export function SaveButtons({slug,visit=false,card=false}){
  const saved=useShelf("saved"),compare=useShelf("compare");
  useEffect(()=>{if(visit) write("recent",[slug,...parse(read("recent")).filter(s=>s!==slug)].slice(0,12));},[slug,visit]);
  function toggle(key,list,limit,added){
    const remove=list.includes(slug);
    if(!remove&&list.length>=limit) return notify("Remove an item first. The limit is "+limit+".");
    write(key,remove?list.filter(s=>s!==slug):[...list,slug]);
    notify(remove?"Removed from "+(key==="saved"?"saved datasets":"comparison"):added);
  }
  const picked=compare.includes(slug),liked=saved.includes(slug);
  return <div className={card ? `${styles.save} ${styles.cardTools}` : styles.save}>
    <button type="button" title="Save dataset" aria-label="Save dataset" aria-pressed={liked}
      onClick={()=>toggle("saved",saved,40,"Saved on this device")}>
      <FiHeart fill={liked?"currentColor":"none"}/>{card && "Save"}
    </button>
    <button type="button" aria-pressed={picked} onClick={()=>toggle("compare",compare,3,"Added to comparison")}>
      {picked?<FiCheck/>:<FiColumns/>} Compare</button>
    {picked&&<Link href="/library?tab=compare">View ({compare.length}) <FiArrowRight/></Link>}
  </div>;
}

export function Library({tab}){
  const keys=useShelf(tab);
  const query=JSON.stringify(keys);
  const [data,setData]=useState(null);
  const [attempt,retry]=useState(0);
  useEffect(()=>{
    if(query==="[]") return;
    const ctrl=new AbortController();
    fetch("/api/catalog/search",{method:"POST",headers:{"Content-Type":"application/json"},body:query,signal:ctrl.signal})
      .then(res=>res.ok?res.json():Promise.reject()).then(({items})=>setData({query,items}))
      .catch(()=>{if(!ctrl.signal.aborted)setData({query,error:true});});
    return ()=>ctrl.abort();
  },[query,attempt]);
  if(keys.length && data?.query!==query)return <RouteSkeleton/>;
  if(keys.length && data?.error)return <button type="button" className="pl-link" onClick={()=>retry(attempt+1)}>Retry loading datasets</button>;
  const items=keys.length?data.items:[];
  if(!items.length)return <div className="pl-panel"><h2 className="text-xl font-bold">{keys.length?"These datasets are no longer listed.":tab==="compare"?"Choose up to three datasets to compare.":tab==="saved"?"Tap a heart to save a dataset.":"Datasets you open will appear here."}</h2><Link href="/datasets" className="btn btn-primary mt-4">Browse datasets</Link>{!!keys.length&&<button type="button" className="pl-link ml-3" onClick={()=>write(tab,[])}>Clear list</button>}</div>;
  return <>
    <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm"><span>Stored on this device · {items.length} listed</span>
      <button className="pl-link" onClick={()=>write(tab,[])}>Clear list</button></div>
    <div className={styles.library} data-compare={tab==="compare"}>
      {items.map(d=><article key={d.slug} className="pl-panel flex flex-col gap-4">
        <div className="flex items-start justify-between gap-2"><Link className="text-xl font-extrabold" href={"/datasets/"+d.slug}>{d.title}</Link>
          <button type="button" aria-label={"Remove "+d.title} className="p-2" onClick={()=>write(tab,keys.filter(k=>k!==d.slug))}><FiX/></button></div>
        <p>{[countryName(d.country),d.industry,d.audience,d.fileExt].filter(Boolean).join(" · ") || "See listing for coverage"}</p>
        <div className={styles.costs}>{d.options.map(p=><div key={p.records}><span>{p.records.toLocaleString("en-US")} records</span><b>{formatDatasetPrice(p.amount,d.currency)}</b></div>)}</div>
        <div><b>{d.sampleRows?.toLocaleString("en-US") || "—"} sample rows · {d.fields || "—"} fields</b>
          <p className="mt-1 text-sm">{d.sampleColumns.join(", ")}</p></div>
        <div className="mt-auto grid gap-2">
          <Link className="pl-link" href={"/datasets/"+d.slug}>View dataset →</Link>
          {tab!=="compare"&&<SaveButtons slug={d.slug}/>}
          {d.options.length>0&&<AddToCart slug={d.slug} records={d.options[0].records} className="btn btn-primary gap-2"/>}
        </div>
      </article>)}
    </div>
  </>;
}

import assert from "node:assert/strict";
import {access,readdir} from "node:fs/promises";
import {datasetOffer} from "../src/lib/dataset-pricing.js";
import {mailMode} from "../src/server/email.mjs";
import db from "../src/server/prisma.mjs";
import {marketIndex} from "../src/server/catalog/service.mjs";
import {appEnv} from "../src/server/env.mjs";
import Redis from "ioredis";

const strict=process.argv.includes("--strict");
const issues=[];
const requireCheck=(ok,label)=>{console.log(ok?"PASS":"ATTENTION",label);if(!ok)issues.push(label);};
try {
  const uri=new URL(process.env.DATABASE_URL);
  assert.ok(["127.0.0.1","localhost","[::1]"].includes(uri.hostname),"Only run these checks on the local copy.");
  const {data}=await marketIndex();
  const tiers=await db.pricingTier.findMany();
  const offers=data.map(d=>datasetOffer(d));
  console.log("Local listings",data.length,"· options",offers.reduce((n,row)=>n+row.options.length,0));
  requireCheck(data.length>0&&data.every(d=>d.hasPreview&&d.sampleDownloadUrl),"Published sample previews ready");
  requireCheck(data.every(d=>d.title && d.description),"Listing names and descriptions");
  requireCheck(tiers.length===3 && offers.every(o=>o.options.length===3&&o.options.every((v,i,a)=>v.amount>0&&v.records>0&&(!i||v.records>a[i-1].records))),"Order quantities and prices");
  requireCheck(!await db.dataset.count({where:{status:"PUBLISHED",pricingGroup:null}}),"Pricing groups independent of display labels");
  const entries=await readdir(".next/standalone");
  requireCheck(!entries.some(n=>/^\.env|^(storage|storage-dev|codex-chat-history|backups|db|tests|\.design|\.archive)$/.test(n)),"Build excludes local data");
  await access(".next/standalone/server.js");
  const active=await db.cryptoPaymentMethod.count({where:{isEnabled:true, walletAddress:{not:""}}});
  requireCheck(active>0,"At least one active crypto method on this database");
  console.log("Ethereum lookup",process.env.PIXELLEADS_ETHEREUM_RPC_URL?"configured":"optional, disabled");
  requireCheck(!["preview","unconfigured"].includes(mailMode()),"Outbound email enabled in this environment");
  const redisUrl=new URL(appEnv.redisUrl);
  if(["127.0.0.1","localhost","[::1]"].includes(redisUrl.hostname)){
    const redis=new Redis(appEnv.redisUrl,{lazyConnect:true,maxRetriesPerRequest:0,connectTimeout:2000,retryStrategy:()=>null});
    redis.on("error",()=>{});
    try{await redis.connect();requireCheck(await redis.ping()==="PONG","Queue reachable");}catch{requireCheck(false,"Queue reachable");}finally{redis.disconnect();}
  } else requireCheck(false,"External queue skipped on local preflight");
  if(issues.length){
    console.warn(issues.length,"release checks require attention. No release performed.");
    if(strict)process.exitCode=1;
  }
} finally {await db.$disconnect();}

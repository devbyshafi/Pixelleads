import {reportIssue} from "@/server/monitor.mjs";
const next=new Map();
export async function POST(request){
  if (request.headers.get("sec-fetch-site")!=="same-origin"||Number(request.headers.get("content-length")||0)>100) return new Response(null,{status:400});
  const area=new URL(request.url).searchParams.get("area");
  if(!/^[a-z-]{0,22}$/.test(area||""))return new Response(null,{status:400});
  const name=["datasets","admin","checkout","cart","account","order","custom-orders","explore","library","quotes"].includes(area)?area:"site";
  if((next.get(name)||0)<Date.now()){
    next.set(name,Date.now()+15000);
    await reportIssue("/"+name,"render");
  }
  return new Response(null,{status:204});
}

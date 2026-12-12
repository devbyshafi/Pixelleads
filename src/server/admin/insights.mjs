import db from "../prisma.mjs";

export async function workQueue(){
  const definitions=[
    ["Payment proofs to review","/admin/orders?queue=review",db.manualPaymentSubmission.count({where:{reviewStatus:"PENDING"}})],
    ["Paid orders to deliver","/admin/orders?queue=paid",db.order.count({where:{status:"PAID"}})],
    ["New custom requests","/admin/custom-orders",db.customOrderRequest.count({where:{status:"NEW"}})],
    ["Support conversations","/admin/support",db.supportThread.count({where:{status:{in:["OPEN","WAITING_ON_TEAM"]}}})],
    ["Dataset previews that failed","/admin/datasets?preview=FAILED",db.dataset.count({where:{currentVersion:{previewStatus:"FAILED"}}})],
    ["Buyer reviews to check","/admin/activity#reviews",db.datasetReview.count({where:{approved:false}})]
  ];
  const values=await Promise.all(definitions.map(row=>row[2]));
  return definitions.map(([title,href],i)=>({title,href,count:values[i]}));
}
const day=86400000;
const periodKey=(date,kind)=>date.toISOString().slice(0,kind==="day"?10:kind==="month"?7:4);
export async function revenue(kind="day",now=new Date()){
  const y=now.getUTCFullYear(), m=now.getUTCMonth(), d=now.getUTCDate();
  const labels=Array.from({length:kind==="day"?14:kind==="month"?12:5},(_,i)=>periodKey(new Date(
    kind==="day"?Date.UTC(y,m,d)-i*day:kind==="month"?Date.UTC(y,m-i,1):Date.UTC(y-i,0,1)
  ),kind)).reverse();
  const rows=await db.$queryRaw`
    SELECT date_trunc(${kind}, coalesce("paidAt","createdAt")) AS bucket, count(*)::int AS orders,
      SUM("totalAmount")::float8 AS amount FROM "Order"
    WHERE status IN ('PAID','PROCESSING','FULFILLED') AND currency='USD'
      AND coalesce("paidAt","createdAt") >= ${new Date(labels[0])}
    GROUP BY 1`;
  return labels.map(date=>{
    const found=rows.find(r=>periodKey(r.bucket,kind)===date);
    return {date,label:kind==="day"?date.slice(5):date,value:found?.amount || 0,orders:found?.orders || 0};
  });
}
export async function performance(now=new Date()){
  const since=new Date(now.getTime()-30*day);
  // Each session must complete these stages in order. Attribute a paid order only once.
  const [counts,queries]=await Promise.all([db.$queryRaw`
    WITH impressions AS (
      SELECT "sessionId", "visitorId", path, "occurredAt" FROM "TrafficEvent"
      WHERE type='PAGE_VIEW' AND "occurredAt">=${since}
    ), searches AS (
      SELECT "sessionId", "visitorId", min("occurredAt") AS t FROM impressions
      WHERE path ~ '^/datasets[?]([^&]*&)*q=[^&]+' GROUP BY 1,2
    ), opened AS (
      SELECT s."sessionId", s."visitorId", min(i."occurredAt") AS t FROM searches s
      JOIN impressions i ON i."sessionId"=s."sessionId" AND i."occurredAt">=s.t AND i.path LIKE '/datasets/%' GROUP BY 1,2
    ), checkout AS (
      SELECT s."sessionId", s."visitorId", min(i."occurredAt") AS t FROM opened s
      JOIN impressions i ON i."sessionId"=s."sessionId" AND i."occurredAt">=s.t AND i.path LIKE '/checkout%' GROUP BY 1,2
    ), attributed AS (
      SELECT DISTINCT ON (o.id) o.id, c."sessionId" FROM checkout c
      JOIN "TrafficVisitor" v ON v.id=c."visitorId"
      JOIN "Order" o ON o."createdAt" BETWEEN c.t AND c.t+interval '24 hours'
      JOIN "ManualPaymentSubmission" p ON p."orderId"=o.id
      WHERE o.status IN ('PAID','PROCESSING','FULFILLED') AND
        (v."userId"=o."userId" OR (o."userId" IS NULL AND lower(p."contactEmail")=lower(v.email)))
      ORDER BY o.id,c.t DESC
    )
    SELECT (SELECT count(*)::int FROM searches) AS searches, (SELECT count(*)::int FROM opened) AS opened,
      (SELECT count(*)::int FROM checkout) AS checkout, (SELECT count(distinct "sessionId")::int FROM attributed) AS paid`,
    db.trafficEvent.findMany({where:{occurredAt:{gte:since},type:"PAGE_VIEW",path:{startsWith:"/datasets?"}},select:{path:true,metadata:true},orderBy:{occurredAt:"desc"},take:10000})
  ]);
  const totals=new Map();
  for(const event of queries){
    const term=new URLSearchParams(event.path.split("?")[1]).get("q")?.trim().toLowerCase();
    if(!term || !/^[\p{L}\s'-]{1,50}$/u.test(term))continue;
    const row=totals.get(term)||{term,views:0,misses:0}; row.views++;if(event.metadata?.matches===0)row.misses++;
    totals.set(term,row);
  }
  return {funnel:counts[0],terms:[...totals.values()].sort((a,b)=>b.misses-a.misses||b.views-a.views).slice(0,12)};
}

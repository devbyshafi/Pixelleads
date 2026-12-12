// Keep this entry independent of file storage. Next traces instrumentation separately.
import {Pool} from "pg";
let pool;
const areas=new Set(["datasets","admin","checkout","cart","account","order","api","custom-orders","explore","library","login","signup","quotes","contact"]);
export async function reportIssue(pathname,kind) {
  const name=String(pathname).split(/[/?]/)[1];
  const area=areas.has(name)?name:"site";
  const code=["render","browser","database","request","backup"].includes(kind)?kind:"request";
  const key=area+"."+code;
  if (!pool) {
    const url=new URL(process.env.DATABASE_URL);
    const schema=url.searchParams.get("schema") || "public";
    if(!/^[A-Za-z0-9_]+$/.test(schema))return;
    pool=new Pool({connectionString:url.toString(),options:"-c search_path="+schema,max:1,idleTimeoutMillis:10000,connectionTimeoutMillis:1200,allowExitOnIdle:true});
    pool.on("error",()=>console.warn("Incident log disconnected"));
  }
  await pool.query('INSERT INTO "SiteIncident" (key,area,code,"lastSeen") VALUES ($1,$2,$3,now()) ON CONFLICT (key) DO UPDATE SET count="SiteIncident".count+1,"lastSeen"=now()',[key,area,code])
    .catch(()=>console.warn("Failed to record application incident",key));
}

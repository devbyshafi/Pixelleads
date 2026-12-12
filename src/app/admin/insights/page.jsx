import Link from "next/link";
import {AdminChartPanel,AdminPanel,AdminPageHeader,AdminInsightCard} from "@/app/components/AdminUi";
import {requireAdmin} from "@/server/auth/session.mjs";
import {performance,revenue} from "@/server/admin/insights.mjs";
import {redirect} from "next/navigation";

export const dynamic="force-dynamic";
const money=n=>n.toLocaleString("en-US",{style:"currency",currency:"USD"});
const periods={day:"Daily",month:"Monthly",year:"Yearly"};
export default async function Page({searchParams}){
  const staff=await requireAdmin();
  if(!staff.roles.some(r=>["OWNER","ADMIN","FINANCE"].includes(r)))redirect("/admin");
  const value=(await searchParams).period;
  const kind=Object.hasOwn(periods,value)?String(value):"day";
  const [series,{funnel,terms}]=await Promise.all([revenue(kind),performance()]);
  const current=series.at(-1),previous=series.at(-2);
  const steps=[["Search",funnel.searches],["View listing",funnel.opened],["Checkout",funnel.checkout],["Purchase",funnel.paid]];
  return <div className="space-y-5">
    <AdminPageHeader title="Sales & discovery" description="Paid orders in USD. Refunded and cancelled orders are excluded."
      actions={<a className="btn btn-primary" href="/api/admin/reports/orders">Download orders CSV ↓</a>}
      stats={<>
        <AdminInsightCard label="Current period" value={money(current.value)} detail={current.date}/>
        <AdminInsightCard label="Previous period" value={money(previous.value)} detail={previous.date}/>
        <AdminInsightCard label="Revenue change" value={money(current.value-previous.value)} detail="Current period to date"/>
        <AdminInsightCard label="Orders" value={current.orders} detail="Paid this period"/>
      </>}/>
    <AdminChartPanel title="Revenue" type="bar" description="Totals by payment date in UTC." data={series} series={[{dataKey:"value",name:"Revenue (USD)"}]}
      action={<div className="flex flex-wrap gap-3">{Object.keys(periods).map(k=><Link key={k} className={k===kind?"font-extrabold underline underline-offset-4":"font-semibold"} href={"?period="+k}>{periods[k]}</Link>)}</div>}/>
    <div className="grid items-start gap-5 xl:grid-cols-2">
      <AdminPanel title="Search to purchase" description="Last 30 days · sessions with analytics enabled. Each stage follows the previous step. Purchases use the most recent matching checkout within 24 hours before the order.">
        {steps.map(([label,n])=><div className="my-4" key={label}>
          <div className="mb-2 flex justify-between gap-2 text-sm"><strong>{label}</strong><span>{n} {funnel.searches?"· "+(100*n/funnel.searches).toFixed(1)+"%":""}</span></div>
          <div className="h-2 rounded bg-[var(--admin-soft)]"><div className="h-full rounded bg-[var(--brand-primary)]" style={{width:100*n/(funnel.searches||1)+"%"}}/></div>
        </div>)}
      </AdminPanel>
      <AdminPanel title="Catalog searches" description="Last 30 days · up to 10,000 recent catalog views. Searches with no results appear first.">
        {!terms.length?<p className="text-sm">No eligible searches yet.</p>:<table className="w-full text-left text-sm"><thead><tr><th>Search</th><th>Views</th><th>No results</th></tr></thead>
          <tbody>{terms.map(t=><tr key={t.term}><td className="max-w-40 break-words py-2"><Link className="underline" href={"/datasets?q="+encodeURIComponent(t.term)}>{t.term}</Link></td><td>{t.views}</td><td>{t.misses}</td></tr>)}</tbody></table>}
      </AdminPanel>
    </div>
  </div>;
}

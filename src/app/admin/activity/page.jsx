import {revalidatePath} from "next/cache";
import {AdminPageHeader,AdminPanel,AdminQueueList} from "@/app/components/AdminUi";
import {requireAdmin} from "@/server/auth/session.mjs";
import db from "@/server/prisma.mjs";
import {workQueue} from "@/server/admin/insights.mjs";
import {writeAuditLog} from "@/server/audit.mjs";
import Link from "next/link";
export const dynamic="force-dynamic";
const canModerate=user=>user.roles.some(r=>["OWNER","ADMIN","OPS"].includes(r));
async function moderate(id,updatedAt,form){
  "use server";
  const user=await requireAdmin();
  if(!canModerate(user))return;
  const action=form.get("action");
  if(!["approve","remove"].includes(action))return;
  await db.$transaction(async tx=>{
    const where={id,updatedAt:new Date(updatedAt)};
    const change=action==="approve"?await tx.datasetReview.updateMany({where,data:{approved:true}}):await tx.datasetReview.deleteMany({where});
    if(change.count)await writeAuditLog({db:tx,actorUserId:user.id,entityId:id,entityType:"DatasetReview",action:"review."+action});
  });
  revalidatePath("/admin/activity");
}

export default async function Activity({searchParams}){
  const user=await requireAdmin();
  const page=Math.max(1,Math.min(10000,parseInt((await searchParams).page,10)||1));
  const [queue,events,incidents,reviews,wallets,failures]=await Promise.all([
    workQueue(),db.auditLog.findMany({orderBy:[{createdAt:"desc"},{id:"desc"}],skip:(page-1)*25,take:26,select:{id:true,action:true,entityType:true,entityId:true,createdAt:true,actor:{select:{name:true}}}}),
    db.siteIncident.findMany({orderBy:{lastSeen:"desc"},take:10}),
    canModerate(user)?db.datasetReview.findMany({orderBy:[{approved:"asc"},{updatedAt:"desc"}],take:30,include:{dataset:{select:{title:true,displayName:true}}}}):[],
    db.cryptoPaymentMethod.count({where:{isEnabled:true}}),
    db.jobRun.count({where:{status:"FAILED",createdAt:{gte:new Date(new Date().getTime()-86400000)}}})
  ]);
  const iso=d=>d.toISOString().slice(0,16).replace("T"," ")+" UTC";
  return <div className="space-y-5">
    <AdminPageHeader title="Activity & alerts" description="Open work, service issues and the staff action history."/>
    <div className="grid items-start gap-5 xl:grid-cols-2">
      <AdminPanel title="Needs attention" action={<Link href="/admin/activity" className="pl-link">Latest</Link>}>
        <AdminQueueList items={queue.map(({title,href,count})=>({title,href,meta:count+" waiting"}))}/>
      </AdminPanel>
      <AdminPanel title="Service health" description="Recent application errors grouped by area. Request contents are omitted.">
        <div className="space-y-3 text-sm">
          <Link className="block font-semibold underline" href="/admin/payments">{wallets?wallets+" active payment methods":"Checkout unavailable · Set up a wallet"}</Link>
          <p>{failures} failed jobs in the past 24 hours</p>
          {incidents.length?incidents.map(i=><div className="border-t border-[var(--admin-border)] pt-3" key={i.key}><b>{i.area} · {i.code}</b><p>{i.count} occurrences · {iso(i.lastSeen)}</p></div>):<p>No application errors recorded.</p>}
        </div>
      </AdminPanel>
    </div>
    {canModerate(user)&&<div id="reviews" className="scroll-mt-24"><AdminPanel title="Buyer reviews" description="Check for private information before publishing. Reviews require a fulfilled order.">
      {!reviews.length&&<p className="text-sm">No reviews yet.</p>}
      {reviews.map(r=><form className="grid gap-2 border-t border-[var(--admin-border)] py-3 text-sm" key={r.id} action={moderate.bind(null,r.id,r.updatedAt.toISOString())}>
        <b>{r.dataset.displayName||r.dataset.title} · {r.rating}/5 · {r.approved?"Published":"Waiting for review"}</b>
        <p className="break-words">{r.body}</p>
        <div className="flex gap-4">{!r.approved&&<button name="action" value="approve" className="btn btn-primary">Publish review</button>}
          <details><summary className="cursor-pointer py-3">Remove</summary><button name="action" value="remove" className="underline">Confirm removal</button></details></div>
      </form>)}
    </AdminPanel></div>}
    <AdminPanel title="Action history">
      {events.length?events.slice(0,25).map(e=><div key={e.id} className="flex flex-wrap items-center justify-between gap-1 border-t border-[var(--admin-border)] py-3 text-sm">
        <span className="break-all"><b>{e.action}</b> · {e.entityType} {e.entityId?.slice(0,8)}</span>
        <span className="text-[var(--muted)]">{e.actor?.name|| (e.actor?"Staff":"System")} · {iso(e.createdAt)}</span>
      </div>):<p>No activity to show.</p>}
      <div className="mt-2 flex justify-end gap-3 text-sm font-semibold">{page>1&&<Link href={"?page="+(page-1)}>Previous</Link>}{events.length>25&&<Link href={"?page="+(page+1)}>Next</Link>}</div>
    </AdminPanel>
  </div>;
}

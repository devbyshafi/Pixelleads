import {revalidatePath} from "next/cache";
import {getSessionUser, requireUser} from "@/server/auth/session.mjs";
import prisma from "@/server/prisma.mjs";
import {FiStar} from "react-icons/fi";
import {z} from "zod";

const purchase=(datasetId,userId)=>({datasetId,order:{userId,status:"FULFILLED"}});
async function review(id,slug,form){
  "use server";
  const user=await requireUser();
  const input=z.object({rating:z.coerce.number().int().min(1).max(5),body:z.string().trim().min(8).max(800)}).safeParse(Object.fromEntries(form));
  if(!input.success || !await prisma.orderItem.findFirst({where:purchase(id,user.id),select:{id:true}}))return;
  const data={...input.data,approved:false};
  await prisma.datasetReview.upsert({where:{userId_datasetId:{userId:user.id,datasetId:id}},update:data,create:{...data,userId:user.id,datasetId:id}});
  revalidatePath("/datasets/"+slug);
  revalidatePath("/admin/activity");
}

export default async function Reviews({id,slug}){
  const user=await getSessionUser();
  const [reviews,item,own]=await Promise.all([
    prisma.datasetReview.findMany({where:{datasetId:id,approved:true,user:{orders:{some:{status:"FULFILLED",items:{some:{datasetId:id}}}}}},orderBy:{updatedAt:"desc"},take:10,select:{id:true,rating:true,body:true}}),
    user&&prisma.orderItem.findFirst({where:purchase(id,user.id),select:{id:true}}),
    user&&prisma.datasetReview.findUnique({where:{userId_datasetId:{userId:user.id,datasetId:id}}}),
  ]);
  return <section className="pl-panel mt-6"><h2 className="text-xl font-extrabold">Verified buyer reviews</h2>
    {reviews.length?reviews.map(r=><div key={r.id} className="mt-4 border-t border-[var(--pl-line)] py-4">
      <p className="flex items-center gap-2 font-semibold"><FiStar/> {r.rating} / 5 · Verified purchase</p>
      <p className="mt-2 break-words">{r.body}</p></div>):
      <p className="mt-2 text-sm text-[var(--pl-quiet)]">No published reviews yet. Customers can review this dataset after delivery.</p>}
    {item&&<details className="mt-4"><summary className="pl-link cursor-pointer">{own?(own.approved?"Edit review":"Review submitted for moderation · Edit"):"Write a review"}</summary>
      <form action={review.bind(null,id,slug)} className="my-4 grid max-w-xl gap-3 text-sm">
        <label>Rating<select className="pl-input" name="rating" defaultValue={own?.rating||""} required><option disabled value="">Choose rating</option>{[5,4,3,2,1].map(i=><option key={i} value={i}>{i} / 5</option>)}</select></label>
        <label>What was useful or missing? Leave out personal or sample data.<textarea name="body" className="pl-input min-h-28" required minLength={8} maxLength={800} defaultValue={own?.body||""}/></label>
        <button className="btn btn-primary">Submit for review</button>
      </form></details>}
  </section>;
}

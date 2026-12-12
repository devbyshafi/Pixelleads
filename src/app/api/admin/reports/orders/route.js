import db from "@/server/prisma.mjs";
import {getSessionUser} from "@/server/auth/session.mjs";
const cell=value=>'"'+String(value??"").replace(/^[\s]*[=+@\-\t\r]/,"'$&").replaceAll('"','""')+'"';
export async function GET(){
  const user=await getSessionUser();
  if(!user?.roles.some(r=>["OWNER","ADMIN","FINANCE"].includes(r)))return new Response(null,{status:403});
  const enc=new TextEncoder();
  let last;
  const body=new ReadableStream({
    start(c){c.enqueue(enc.encode("Order,Placed UTC,Paid UTC,Status,Currency,Amount,Paid revenue,Items\r\n"));},
    async pull(c){
      const rows=await db.order.findMany({orderBy:{id:"asc"},take:250,...(last?{cursor:{id:last},skip:1}:{}),
        select:{id:true,createdAt:true,paidAt:true,currency:true,status:true,totalAmount:true,items:{select:{title:true,quantity:true}}}});
      if(!rows.length)return c.close();
      last=rows.at(-1).id;
      const lines=rows.map(r=>[r.id,r.createdAt.toISOString(),r.paidAt?.toISOString(),r.status,r.currency,r.totalAmount,
        ["PAID","PROCESSING","FULFILLED"].includes(r.status)?r.totalAmount:0,
        r.items.map(i=>i.title+" × "+i.quantity).join(" / ")].map(cell).join(","));
      c.enqueue(enc.encode(lines.join("\r\n")+"\r\n"));
    }
  });
  return new Response(body,{headers:{"Content-Type":"text/csv; charset=utf-8","Content-Disposition":'attachment; filename="pixelleads-orders.csv"',"Cache-Control":"private, no-store"}});
}

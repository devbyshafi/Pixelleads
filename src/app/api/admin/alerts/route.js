import {workQueue} from "@/server/admin/insights.mjs";
import {getSessionUser} from "@/server/auth/session.mjs";
import {ADMIN_ROLES,hasAnyRole} from "@/server/auth/roles.mjs";
export async function GET(){
  const user=await getSessionUser();
  if(!user || !hasAnyRole(user.roles,ADMIN_ROLES))return new Response(null,{status:403});
  const count=(await workQueue()).reduce((n,item)=>n+item.count,0);
  return Response.json({count},{headers:{"Cache-Control":"private, no-store"}});
}

import { NextResponse } from "next/server";

import { requireApiRoles } from "@/server/auth/api.mjs";
import { revokeAllApiTokensForUser } from "@/server/auth/service.mjs";
import { ADMIN_ROLES, API_SCOPE } from "@/server/auth/roles.mjs";

export async function POST(request, context) {
  const authResult = await requireApiRoles(request, ADMIN_ROLES, [API_SCOPE.ADMIN_USERS]);
  if (!authResult.ok) {
    return authResult.response;
  }

  const params = await context.params;
  const revokedCount = await revokeAllApiTokensForUser({
    userId: params.id,
    actorUserId: authResult.user.id,
  });

  return NextResponse.json({
    ok: true,
    revokedCount,
  });
}

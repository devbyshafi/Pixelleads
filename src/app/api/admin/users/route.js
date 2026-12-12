import { NextResponse } from "next/server";

import { requireApiRoles } from "@/server/auth/api.mjs";
import { listUsersForAdmin } from "@/server/auth/service.mjs";
import { ADMIN_ROLES, API_SCOPE } from "@/server/auth/roles.mjs";

export async function GET(request) {
  const authResult = await requireApiRoles(request, ADMIN_ROLES, [API_SCOPE.ADMIN_USERS]);
  if (!authResult.ok) {
    return authResult.response;
  }

  const users = await listUsersForAdmin();
  return NextResponse.json({ ok: true, users });
}

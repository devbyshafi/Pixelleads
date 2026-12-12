import { NextResponse } from "next/server";

import { requireApiRoles } from "@/server/auth/api.mjs";
import { ADMIN_ROLES, API_SCOPE } from "@/server/auth/roles.mjs";
import { getTrafficSummary } from "@/server/traffic/service.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
  const authResult = await requireApiRoles(request, ADMIN_ROLES, [API_SCOPE.ADMIN_TRAFFIC]);
  if (!authResult.ok) {
    return authResult.response;
  }

  const summary = await getTrafficSummary();
  return NextResponse.json({ ok: true, summary });
}

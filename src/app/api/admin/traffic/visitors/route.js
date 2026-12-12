import { NextResponse } from "next/server";

import { requireApiRoles } from "@/server/auth/api.mjs";
import { ADMIN_ROLES, API_SCOPE } from "@/server/auth/roles.mjs";
import { listTrafficVisitors } from "@/server/traffic/service.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
  const authResult = await requireApiRoles(request, ADMIN_ROLES, [API_SCOPE.ADMIN_TRAFFIC]);
  if (!authResult.ok) {
    return authResult.response;
  }

  const { searchParams } = new URL(request.url);
  const payload = await listTrafficVisitors({
    search: searchParams.get("search") || "",
    page: searchParams.get("page") || 1,
    pageSize: searchParams.get("pageSize") || 50,
  });

  return NextResponse.json({ ok: true, ...payload });
}

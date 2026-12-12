import { NextResponse } from "next/server";

import { invalidateCatalog } from "@/server/catalog/cache.mjs";
import { requireApiRoles } from "@/server/auth/api.mjs";
import { ADMIN_ROLES, API_SCOPE } from "@/server/auth/roles.mjs";
import { publishDataset } from "@/server/catalog/mutations.mjs";

export async function POST(_request, context) {
  const authResult = await requireApiRoles(_request, ADMIN_ROLES, [API_SCOPE.ADMIN_CATALOG]);
  if (!authResult.ok) {
    return authResult.response;
  }

  try {
    const params = await context.params;
    const dataset = await publishDataset(params.id, authResult.user.id);
    await invalidateCatalog();
    return NextResponse.json({ ok: true, dataset });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error.message || "Publish failed." },
      { status: 500 }
    );
  }
}

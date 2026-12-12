import { NextResponse } from "next/server";

import { invalidateCatalog } from "@/server/catalog/cache.mjs";
import { requireApiRoles } from "@/server/auth/api.mjs";
import { ADMIN_ROLES, API_SCOPE } from "@/server/auth/roles.mjs";
import { attachDatasetSourceFile } from "@/server/catalog/mutations.mjs";

export const runtime = "nodejs";

export async function POST(request, context) {
  const authResult = await requireApiRoles(request, ADMIN_ROLES, [API_SCOPE.ADMIN_CATALOG]);
  if (!authResult.ok) return authResult.response;

  try {
    const { id } = await context.params;
    const formData = await request.formData();
    const sourceFile = formData.get("file");
    const result = await attachDatasetSourceFile({
      datasetId: id,
      sourceFile,
      createdById: authResult.user.id,
    });
    await invalidateCatalog();
    return NextResponse.json({ ok: true, result });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error.message || "Could not attach source file." },
      { status: 500 }
    );
  }
}

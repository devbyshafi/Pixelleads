import { NextResponse } from "next/server";

import { requireApiRoles } from "@/server/auth/api.mjs";
import { ADMIN_ROLES, API_SCOPE } from "@/server/auth/roles.mjs";
import { upsertCryptoPaymentMethod } from "@/server/payments/crypto.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PATCH(request, context) {
  const authResult = await requireApiRoles(request, ADMIN_ROLES, [API_SCOPE.ADMIN_ORDERS]);
  if (!authResult.ok) return authResult.response;

  try {
    const params = await context.params;
    const formData = await request.formData();
    const method = await upsertCryptoPaymentMethod({
      methodId: params.id,
      actorUserId: authResult.user.id,
      payload: Object.fromEntries(formData.entries()),
      qrFile: formData.get("qrFile"),
    });

    return NextResponse.json({ ok: true, method });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error.message || "Could not update payment method." },
      { status: 400 }
    );
  }
}

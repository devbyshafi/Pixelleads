import { NextResponse } from "next/server";

import { requireApiRoles } from "@/server/auth/api.mjs";
import { ADMIN_ROLES, API_SCOPE } from "@/server/auth/roles.mjs";
import { listAdminCryptoPaymentMethods, upsertCryptoPaymentMethod } from "@/server/payments/crypto.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
  const authResult = await requireApiRoles(request, ADMIN_ROLES, [API_SCOPE.ADMIN_ORDERS]);
  if (!authResult.ok) return authResult.response;

  const methods = await listAdminCryptoPaymentMethods();
  return NextResponse.json({ ok: true, methods });
}

export async function POST(request) {
  const authResult = await requireApiRoles(request, ADMIN_ROLES, [API_SCOPE.ADMIN_ORDERS]);
  if (!authResult.ok) return authResult.response;

  try {
    const formData = await request.formData();
    const method = await upsertCryptoPaymentMethod({
      actorUserId: authResult.user.id,
      payload: Object.fromEntries(formData.entries()),
      qrFile: formData.get("qrFile"),
    });

    return NextResponse.json({ ok: true, method });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error.message || "Could not save payment method." },
      { status: 400 }
    );
  }
}

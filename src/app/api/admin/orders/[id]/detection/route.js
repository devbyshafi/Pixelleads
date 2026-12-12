import { NextResponse } from "next/server";
import { requireApiRoles } from "@/server/auth/api.mjs";
import { ADMIN_ROLES, API_SCOPE } from "@/server/auth/roles.mjs";
import { isOrderId } from "@/server/orders/guest-access.mjs";
import { inspectOrderPayment } from "@/server/payments/detection.mjs";
import prisma from "@/server/prisma.mjs";

export async function GET(request, context) {
  const auth = await requireApiRoles(request, ADMIN_ROLES, [API_SCOPE.ADMIN_ORDERS]);
  if (!auth.ok) return auth.response;
  const { id } = await context.params;
  const inspection = isOrderId(id) && await inspectOrderPayment(prisma, id);
  if (!inspection) return NextResponse.json({ ok: false }, { status: 404 });
  return NextResponse.json({ ok: true, inspection }, { headers: { "Cache-Control": "private, no-store" } });
}

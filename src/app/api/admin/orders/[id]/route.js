import { NextResponse } from "next/server";
import { z } from "zod";

import { requireApiRoles } from "@/server/auth/api.mjs";
import { AdminOrderConflict, deleteAdminOrder, updateAdminOrder } from "@/server/admin/service.mjs";
import { ADMIN_ROLES, API_SCOPE } from "@/server/auth/roles.mjs";

const orderStatus = z.enum(["DRAFT", "PENDING_PAYMENT", "PAID", "PROCESSING", "FULFILLED", "REFUNDED", "CANCELLED"]);
const updateOrderSchema = z.object({
  status: orderStatus,
  expectedStatus: orderStatus.optional(),
  note: z.string().trim().max(1000).optional().or(z.literal("")),
});

export async function PATCH(request, context) {
  const authResult = await requireApiRoles(request, ADMIN_ROLES, [API_SCOPE.ADMIN_ORDERS]);
  if (!authResult.ok) {
    return authResult.response;
  }

  try {
    const params = await context.params;
    const payload = updateOrderSchema.parse(await request.json());
    const order = await updateAdminOrder({
      orderId: params.id,
      status: payload.status,
      expectedStatus: payload.expectedStatus,
      note: payload.note || "",
      actorUserId: authResult.user.id,
    });

    return NextResponse.json({ ok: true, order });
  } catch (error) {
    if (error instanceof AdminOrderConflict) {
      return NextResponse.json({ ok: false, error: error.message }, { status: 409 });
    }
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { ok: false, error: error.issues[0]?.message || "Invalid order update." },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { ok: false, error: error.message || "Could not update order." },
      { status: 500 }
    );
  }
}

export async function DELETE(request, context) {
  const authResult = await requireApiRoles(request, ADMIN_ROLES, [API_SCOPE.ADMIN_ORDERS]);
  if (!authResult.ok) {
    return authResult.response;
  }

  try {
    const params = await context.params;
    const deleted = await deleteAdminOrder({
      orderId: params.id,
      actorUserId: authResult.user.id,
    });

    return NextResponse.json({ ok: true, deleted });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error.message || "Could not delete order." },
      { status: error.message === "Order not found." ? 404 : 500 }
    );
  }
}

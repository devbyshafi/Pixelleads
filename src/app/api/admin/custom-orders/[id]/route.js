import { NextResponse } from "next/server";
import { z } from "zod";

import { requireApiRoles } from "@/server/auth/api.mjs";
import { CustomOrderConflict, deleteAdminCustomOrder, updateAdminCustomOrder } from "@/server/admin/service.mjs";
import { ADMIN_ROLES, API_SCOPE } from "@/server/auth/roles.mjs";

const updateCustomOrderSchema = z.object({
  version: z.string().datetime().optional(),
  status: z.enum(["NEW", "QUALIFIED", "QUOTED", "APPROVED", "PAID", "DELIVERED", "CLOSED"]),
  assignedToId: z.string().uuid().optional().or(z.literal("")),
});

export async function PATCH(request, context) {
  const authResult = await requireApiRoles(request, ADMIN_ROLES, [API_SCOPE.ADMIN_ORDERS]);
  if (!authResult.ok) {
    return authResult.response;
  }

  try {
    const params = await context.params;
    const payload = updateCustomOrderSchema.parse(await request.json());
    const customOrder = await updateAdminCustomOrder({
      requestId: params.id,
      status: payload.status,
      expectedVersion: payload.version,
      assignedToId: payload.assignedToId || null,
      actorUserId: authResult.user.id,
    });

    return NextResponse.json({ ok: true, customOrder });
  } catch (error) {
    if (error instanceof CustomOrderConflict) return NextResponse.json({ ok: false, error: error.message }, { status: 409 });
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { ok: false, error: error.issues[0]?.message || "Invalid custom order update." },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { ok: false, error: error.message || "Could not update custom order." },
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
    const deleted = await deleteAdminCustomOrder({
      requestId: params.id,
      actorUserId: authResult.user.id,
    });

    return NextResponse.json({ ok: true, deleted });
  } catch (error) {
    if (error instanceof CustomOrderConflict) return NextResponse.json({ ok: false, error: error.message }, { status: 409 });
    return NextResponse.json(
      { ok: false, error: error.message || "Could not delete custom request." },
      { status: error.message === "Custom request not found." ? 404 : 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { z } from "zod";

import { requireApiRoles } from "@/server/auth/api.mjs";
import { ADMIN_ROLES, API_SCOPE } from "@/server/auth/roles.mjs";
import { ManualPaymentReviewConflict, reviewManualPayment } from "@/server/payments/crypto.mjs";
import { getAdminOrderById } from "@/server/admin/service.mjs";

const reviewSchema = z.object({
  action: z.enum(["verify", "reject"]),
  adminNote: z.string().trim().max(1000).optional().or(z.literal("")),
});

export async function POST(request, context) {
  const authResult = await requireApiRoles(request, ADMIN_ROLES, [API_SCOPE.ADMIN_ORDERS]);
  if (!authResult.ok) return authResult.response;

  try {
    const params = await context.params;
    const payload = reviewSchema.parse(await request.json());
    await reviewManualPayment({
      orderId: params.id,
      action: payload.action,
      adminNote: payload.adminNote || "",
      actorUserId: authResult.user.id,
    });
    const order = await getAdminOrderById(params.id);

    return NextResponse.json({ ok: true, order });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { ok: false, error: error.issues[0]?.message || "Invalid review action." },
        { status: 400 }
      );
    }

    if (error instanceof ManualPaymentReviewConflict) {
      return NextResponse.json({ ok: false, error: error.message }, { status: 409 });
    }

    return NextResponse.json(
      { ok: false, error: error.message || "Could not review payment proof." },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";

import { requireApiRoles } from "@/server/auth/api.mjs";
import { issuePasswordResetToken } from "@/server/auth/service.mjs";
import { ADMIN_ROLES, API_SCOPE } from "@/server/auth/roles.mjs";

export async function POST(request, context) {
  const authResult = await requireApiRoles(request, ADMIN_ROLES, [API_SCOPE.ADMIN_USERS]);
  if (!authResult.ok) {
    return authResult.response;
  }

  try {
    const params = await context.params;
    const reset = await issuePasswordResetToken({
      userId: params.id,
      createdById: authResult.user.id,
    });

    return NextResponse.json({
      ok: true,
      reset: {
        id: reset.resetToken.id,
        resetUrl: reset.resetUrl,
        expiresAt: reset.resetToken.expiresAt.toISOString(),
      },
    });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error.message || "Could not issue password reset." },
      { status: 500 }
    );
  }
}

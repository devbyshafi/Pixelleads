import { NextResponse } from "next/server";
import { z } from "zod";

import { requireApiRoles } from "@/server/auth/api.mjs";
import { updateUserRoles } from "@/server/auth/service.mjs";
import { ADMIN_ROLES, API_SCOPE, ROLE } from "@/server/auth/roles.mjs";

const roleUpdateSchema = z.object({
  roles: z.array(z.nativeEnum(ROLE)).min(1),
});

export async function POST(request, context) {
  const authResult = await requireApiRoles(request, ADMIN_ROLES, [API_SCOPE.ADMIN_USERS]);
  if (!authResult.ok) {
    return authResult.response;
  }

  try {
    const payload = roleUpdateSchema.parse(await request.json());
    const params = await context.params;
    const user = await updateUserRoles({
      targetUserId: params.id,
      roles: payload.roles,
      actorUserId: authResult.user.id,
    });

    return NextResponse.json({ ok: true, user });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { ok: false, error: error.issues[0]?.message || "Invalid role payload." },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { ok: false, error: error.message || "Could not update roles." },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";

import { requireApiUser } from "@/server/auth/api.mjs";
import { revokeApiToken } from "@/server/auth/service.mjs";
import { API_SCOPE } from "@/server/auth/roles.mjs";

export async function DELETE(request, context) {
  const authResult = await requireApiUser(request, {
    scopes: [API_SCOPE.TOKENS_MANAGE],
  });
  if (!authResult.ok) {
    return authResult.response;
  }

  const params = await context.params;
  const revokedCount = await revokeApiToken({
    tokenId: params.id,
    actorUserId: authResult.user.id,
    userId: authResult.user.id,
  });

  if (revokedCount === 0) {
    return NextResponse.json(
      { ok: false, error: "API token not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({ ok: true });
}

import { NextResponse } from "next/server";
import { z } from "zod";

import { requireApiUser } from "@/server/auth/api.mjs";
import { createApiToken, listApiTokensForUser } from "@/server/auth/service.mjs";
import { API_SCOPE, normalizeScopes } from "@/server/auth/roles.mjs";

const createTokenSchema = z.object({
  name: z.string().trim().min(2).max(80),
  scopes: z.array(z.string()).min(1),
  expiresInDays: z.number().int().positive().max(365).optional(),
});

export async function GET(request) {
  const authResult = await requireApiUser(request, {
    scopes: [API_SCOPE.TOKENS_MANAGE],
  });
  if (!authResult.ok) {
    return authResult.response;
  }

  const tokens = await listApiTokensForUser(authResult.user.id);
  return NextResponse.json({
    ok: true,
    tokens,
    allowedScopes: normalizeScopes(authResult.user.scopes || []),
  });
}

export async function POST(request) {
  const authResult = await requireApiUser(request, {
    scopes: [API_SCOPE.TOKENS_MANAGE],
  });
  if (!authResult.ok) {
    return authResult.response;
  }

  try {
    const payload = createTokenSchema.parse(await request.json());
    const requestedScopes = normalizeScopes(payload.scopes);
    const callerScopes = normalizeScopes(authResult.user.scopes || []);
    const invalidScope = requestedScopes.find((scope) => !callerScopes.includes(scope));
    if (invalidScope) {
      return NextResponse.json(
        { ok: false, error: `You cannot grant scope ${invalidScope}.` },
        { status: 403 }
      );
    }

    const token = await createApiToken({
      userId: authResult.user.id,
      createdById: authResult.user.id,
      name: payload.name,
      scopes: requestedScopes,
      expiresInDays: payload.expiresInDays || 30,
    });

    return NextResponse.json({
      ok: true,
      token,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { ok: false, error: error.issues[0]?.message || "Invalid token request." },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { ok: false, error: error.message || "Could not create API token." },
      { status: 500 }
    );
  }
}

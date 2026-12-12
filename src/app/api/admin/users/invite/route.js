import { NextResponse } from "next/server";
import { z } from "zod";

import { requireApiRoles } from "@/server/auth/api.mjs";
import { issueInviteToken } from "@/server/auth/service.mjs";
import { ADMIN_ROLES, API_SCOPE, ROLE } from "@/server/auth/roles.mjs";

const inviteSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  name: z.string().trim().min(2).max(120),
  company: z.string().trim().max(160).optional().or(z.literal("")),
  role: z.nativeEnum(ROLE),
});

export async function POST(request) {
  const authResult = await requireApiRoles(request, ADMIN_ROLES, [API_SCOPE.ADMIN_USERS]);
  if (!authResult.ok) {
    return authResult.response;
  }

  try {
    const payload = inviteSchema.parse(await request.json());
    const invite = await issueInviteToken({
      email: payload.email,
      name: payload.name,
      company: payload.company || "",
      role: payload.role,
      invitedById: authResult.user.id,
    });

    return NextResponse.json({
      ok: true,
      invite: {
        id: invite.invite.id,
        email: invite.invite.email,
        role: invite.invite.role,
        expiresAt: invite.invite.expiresAt.toISOString(),
        inviteUrl: invite.inviteUrl,
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { ok: false, error: error.issues[0]?.message || "Invalid invite payload." },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { ok: false, error: error.message || "Could not create invite." },
      { status: 500 }
    );
  }
}

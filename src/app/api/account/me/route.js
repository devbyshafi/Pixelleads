import { NextResponse } from "next/server";
import { z } from "zod";

import { requireApiUser } from "@/server/auth/api.mjs";
import { getCurrentUserProfile, updateCurrentUserProfile } from "@/server/auth/service.mjs";
import { API_SCOPE } from "@/server/auth/roles.mjs";

const profileSchema = z.object({
  name: z.string().trim().min(2).max(120),
  company: z.string().trim().max(160).optional().or(z.literal("")),
});

export async function GET(request) {
  const authResult = await requireApiUser(request, {
    scopes: [API_SCOPE.PROFILE_READ],
  });
  if (!authResult.ok) {
    return authResult.response;
  }

  const profile = await getCurrentUserProfile(authResult.user.id);
  return NextResponse.json({ ok: true, profile });
}

export async function PATCH(request) {
  const authResult = await requireApiUser(request, {
    scopes: [API_SCOPE.PROFILE_READ],
  });
  if (!authResult.ok) {
    return authResult.response;
  }

  try {
    const payload = profileSchema.parse(await request.json());
    const profile = await updateCurrentUserProfile({
      userId: authResult.user.id,
      name: payload.name,
      company: payload.company || null,
    });

    return NextResponse.json({ ok: true, profile });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { ok: false, error: error.issues[0]?.message || "Invalid profile payload." },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { ok: false, error: error.message || "Could not update profile." },
      { status: 500 }
    );
  }
}

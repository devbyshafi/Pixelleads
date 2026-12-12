import { NextResponse } from "next/server";
import { z } from "zod";

import { acceptInviteToken } from "@/server/auth/service.mjs";

const inviteAcceptSchema = z.object({
  token: z.string().trim().min(10),
  name: z.string().trim().min(2).max(120),
  password: z.string().min(8).max(128),
});

export async function POST(request) {
  try {
    const payload = inviteAcceptSchema.parse(await request.json());
    const user = await acceptInviteToken(payload);

    return NextResponse.json({
      ok: true,
      user: {
        id: user.id,
        email: user.email,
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
      { ok: false, error: error.message || "Could not accept invite." },
      { status: 500 }
    );
  }
}

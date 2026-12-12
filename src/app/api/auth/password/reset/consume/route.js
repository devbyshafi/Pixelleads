import { NextResponse } from "next/server";
import { z } from "zod";

import { consumePasswordResetToken } from "@/server/auth/service.mjs";

const resetConsumeSchema = z.object({
  token: z.string().trim().min(10).max(180),
  password: z.string().min(8).max(128),
});

export async function POST(request) {
  try {
    const payload = resetConsumeSchema.parse(await request.json());
    const user = await consumePasswordResetToken(payload);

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
        { ok: false, error: error.issues[0]?.message || "Invalid reset payload." },
        { status: 400 }
      );
    }

    const invalid = error.message === "Password reset link is invalid or expired.";
    return NextResponse.json(
      { ok: false, error: invalid ? error.message : "Could not reset your password. Try again shortly." },
      { status: invalid ? 400 : 503 }
    );
  }
}

import { NextResponse } from "next/server";
import { z } from "zod";

import { SESSION_COOKIE_NAME, authenticateCredentials, createUserSession, getSessionCookieOptions } from "@/auth";

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(8).max(128),
});

export async function POST(request) {
  try {
    const payload = loginSchema.parse(await request.json());
    const user = await authenticateCredentials(payload.email, payload.password);

    if (!user) {
      return NextResponse.json(
        { ok: false, error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const { sessionToken, expires } = await createUserSession(user.id);
    const response = NextResponse.json({
      ok: true,
      session: {
        user,
        expires: expires.toISOString(),
      },
    });
    response.cookies.set(SESSION_COOKIE_NAME, sessionToken, getSessionCookieOptions(expires));
    return response;
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { ok: false, error: error.issues[0]?.message || "Invalid login payload." },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { ok: false, error: error.message || "Authentication is not configured correctly." },
      { status: 500 }
    );
  }
}

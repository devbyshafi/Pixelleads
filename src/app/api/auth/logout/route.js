import { NextResponse } from "next/server";

import { SESSION_COOKIE_NAME, destroyUserSession, getSessionCookieOptions } from "@/auth";

export async function POST(request) {
  const sessionToken = request.cookies.get(SESSION_COOKIE_NAME)?.value || "";
  await destroyUserSession(sessionToken);

  const response = NextResponse.json({ ok: true });
  response.cookies.set(
    SESSION_COOKIE_NAME,
    "",
    getSessionCookieOptions(new Date(0))
  );
  return response;
}

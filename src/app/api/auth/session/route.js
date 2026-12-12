import { NextResponse } from "next/server";

import { auth } from "@/auth";

export async function GET() {
  const session = await auth();
  return NextResponse.json({
    ok: true,
    session: session
      ? {
          user: session.user,
          expires: session.expires.toISOString(),
        }
      : null,
  });
}

import { NextResponse } from "next/server";

function legacyResponse() {
  return NextResponse.json(
    {
      ok: false,
      error: "Legacy next-auth route is no longer used. Use /api/auth/login, /api/auth/logout, and /api/auth/session.",
    },
    { status: 410 }
  );
}

export async function GET() {
  return legacyResponse();
}

export async function POST() {
  return legacyResponse();
}

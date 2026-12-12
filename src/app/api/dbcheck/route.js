import { NextResponse } from "next/server";
import prisma from "@/server/prisma.mjs";

export const runtime = "nodejs";

// Retain the legacy health probe while using the application's connection pool.
export async function GET() {
  try {
    const [row] = await prisma.$queryRaw`SELECT NOW() AS now`;
    return NextResponse.json({ ok: true, connected: true, time: row.now });
  } catch {
    return NextResponse.json({ ok: false, connected: false, error: "Database unavailable." }, { status: 503 });
  }
}

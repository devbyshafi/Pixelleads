import { NextResponse } from "next/server";

import prisma from "@/server/prisma.mjs";
import { getRedisConnection } from "@/server/queue.mjs";

export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    const redisConnection = getRedisConnection();
    const redis = await redisConnection.ping();

    return NextResponse.json({
      ok: true,
      services: {
        database: "ok",
        redis: redis === "PONG" ? "ok" : redis,
      },
      ts: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Health check failed.",
      },
      { status: 500 }
    );
  }
}

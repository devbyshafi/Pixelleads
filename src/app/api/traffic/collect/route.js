import { NextResponse } from "next/server";
import { z } from "zod";

import { tryResolveApiAuth } from "@/server/auth/api.mjs";
import {
  collectTrafficEvent,
  getTrafficCookieOptions,
  TRAFFIC_VISITOR_COOKIE,
} from "@/server/traffic/service.mjs";

export const runtime = "nodejs";

const payloadSchema = z.object({
  type: z.enum(["PAGE_VIEW", "HEARTBEAT", "IDENTIFY", "page_view", "heartbeat", "identify"]).optional(),
  visitorKey: z.string().trim().min(8).max(120).optional(),
  sessionKey: z.string().trim().min(8).max(120).optional(),
  path: z.string().trim().max(1000).optional(),
  title: z.string().trim().max(220).optional(),
  referrer: z.string().trim().max(1000).optional().nullable(),
  metadata: z.record(z.string(), z.any()).optional(),
});

export async function POST(request) {
  let payload = {};
  try {
    payload = payloadSchema.parse(await request.json().catch(() => ({})));
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid traffic payload." }, { status: 400 });
  }

  const authResult = await tryResolveApiAuth(request);
  const result = await collectTrafficEvent({
    request,
    payload,
    user: authResult.ok ? authResult.user : null,
  });

  const response = NextResponse.json({
    ok: true,
    ignored: result.ignored,
    visitorKey: result.visitorKey,
    sessionKey: result.sessionKey,
  });

  if (result.visitorKey) {
    response.cookies.set(TRAFFIC_VISITOR_COOKIE, result.visitorKey, getTrafficCookieOptions());
  }

  return response;
}

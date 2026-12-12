/**
 * PIXELLEADS CORE SYSTEM - SESSION PROTOCOL
 * STATUS: REFACTORED FOR GUEST ACCESS
 * TIMESTAMP: 2026-05-11 23:34
 */
import { NextResponse } from "next/server";
import { z } from "zod";

import { tryResolveApiAuth } from "@/server/auth/api.mjs";
import { createCheckoutForDataset } from "@/server/orders/service.mjs";

const payloadSchema = z.object({
  slug: z.string().trim().min(1),
  records: z.number().int().positive().optional(),
  visitorKey: z.string().trim().min(8).max(120).optional(),
});

export async function POST(request) {
  // Attempt to resolve user if logged in, but allow guest access
  const authResult = await tryResolveApiAuth(request);
  const user = authResult.ok ? authResult.user : null;

  try {
    const payload = payloadSchema.parse(await request.json());
    const session = await createCheckoutForDataset({
      userId: user?.id || null,
      slug: payload.slug,
      records: payload.records,
      visitorKey: payload.visitorKey,
    });

    return NextResponse.json({ ok: true, session });
  } catch (error) {
    console.error("SESSION_ERROR:", error);
    const expectedClientError = [
      "Dataset is not available for purchase.",
      "Dataset pricing is not configured.",
      "Stripe is not configured.",
    ].includes(error.message);

    return NextResponse.json(
      { ok: false, error: error.message || "Session initialization failed." },
      { status: expectedClientError ? 400 : 500 }
    );
  }
}

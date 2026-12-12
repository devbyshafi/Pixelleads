export const runtime = "nodejs";

import { NextResponse } from "next/server";

import { tryResolveApiAuth } from "@/server/auth/api.mjs";
import { createCheckoutForDataset } from "@/server/orders/service.mjs";

export async function POST(request) {
  const authResult = await tryResolveApiAuth(request);
  const userId = authResult.ok ? authResult.user.id : null;

  try {
    const body = await request.json();
    const slug = String(body?.slug || "").trim();
    if (!slug) {
      return NextResponse.json(
        { ok: false, error: "Missing required field: slug." },
        { status: 400 }
      );
    }

    const session = await createCheckoutForDataset({
      userId,
      slug,
    });

    return NextResponse.json({ ok: true, session });
  } catch (error) {
    const expectedClientError = [
      "Dataset is not available for purchase.",
      "Dataset pricing is not configured.",
      "Stripe is not configured.",
    ].includes(error.message);

    return NextResponse.json(
      { ok: false, error: error.message || "Could not create order." },
      { status: expectedClientError ? 400 : 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    route: "/api/orders/create",
    note: "Compatibility wrapper around Stripe checkout session creation.",
  });
}

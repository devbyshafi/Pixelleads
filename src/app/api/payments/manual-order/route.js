import { NextResponse } from "next/server";

import { tryResolveApiAuth } from "@/server/auth/api.mjs";
import { requireAuthSecret } from "@/server/env.mjs";
import { createGuestOrderAccess, orderStatusPath } from "@/server/orders/guest-access.mjs";
import { CheckoutConflict, createManualCryptoOrder } from "@/server/payments/crypto.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  const authResult = await tryResolveApiAuth(request);
  const userId = authResult.ok ? authResult.user.id : null;

  try {
    const guestSecret = userId ? null : requireAuthSecret();
    const formData = await request.formData();
    const result = await createManualCryptoOrder({
      request,
      userId,
      formData,
    });

    const response = NextResponse.json({ ok: true, ...result, statusUrl: orderStatusPath(result.orderId) });
    if (guestSecret) response.cookies.set(createGuestOrderAccess(result.orderId, guestSecret));
    return response;
  } catch (error) {
    if (error instanceof CheckoutConflict) {
      return NextResponse.json({ ok: false, error: error.message }, { status: 409 });
    }
    const expected = [
      "Name is required.",
      "Valid email is required.",
      "Database requirements must be at least 10 characters.",
      "Select a crypto payment method.",
      "Invalid checkout key.",
      "A valid record quantity is required.",
      "Selected crypto payment method is unavailable.",
      "Custom orders require a valid payment amount.",
      "Dataset is not available for purchase.",
      "Dataset pricing is not configured.",
      "Missing upload file.",
      "Only PNG, JPG, and WEBP images are allowed.",
      "Choose a valid PNG, JPG, or WEBP screenshot.",
      "Image is too large. Maximum size is 8 MB.",
    ].includes(error.message);

    return NextResponse.json(
      { ok: false, error: expected ? error.message : "Could not confirm your order. Retry with the same proof." },
      { status: expected ? 400 : 500 }
    );
  }
}

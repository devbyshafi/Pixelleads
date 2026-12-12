import { NextResponse } from "next/server";

import { listEnabledCryptoPaymentMethods } from "@/server/payments/crypto.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const methods = await listEnabledCryptoPaymentMethods();
  return NextResponse.json({ ok: true, methods });
}

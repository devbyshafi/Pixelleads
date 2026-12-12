import { NextResponse } from "next/server";
import QRCode from "qrcode";

import { requireApiRoles } from "@/server/auth/api.mjs";
import { ADMIN_ROLES, API_SCOPE } from "@/server/auth/roles.mjs";
import prisma from "@/server/prisma.mjs";
import { buildCryptoQrPayload, cryptoPaymentModelsReady } from "@/server/payments/crypto.mjs";
import { readStoredFile } from "@/server/storage/local-storage.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function isGeneratedQrRoute(value = "", methodId = "") {
  const url = String(value || "").trim();
  return url === `/api/admin/payment-methods/${methodId}/qr` || url === `/api/payments/crypto-methods/${methodId}/qr`;
}

export async function GET(request, context) {
  const authResult = await requireApiRoles(request, ADMIN_ROLES, [API_SCOPE.ADMIN_ORDERS]);
  if (!authResult.ok) return authResult.response;

  try {
    if (!cryptoPaymentModelsReady()) {
      return NextResponse.json({ ok: false, error: "Crypto payments are not ready." }, { status: 503 });
    }

    const params = await context.params;
    const method = await prisma.cryptoPaymentMethod.findUnique({
      where: { id: params.id },
      include: { qrFile: true },
    });

    if (!method) {
      return NextResponse.json({ ok: false, error: "Payment method not found." }, { status: 404 });
    }

    if (method.qrImageUrl && !method.qrFile && !isGeneratedQrRoute(method.qrImageUrl, method.id)) {
      return NextResponse.redirect(method.qrImageUrl);
    }

    if (!method.qrFile) {
      const buffer = await QRCode.toBuffer(buildCryptoQrPayload(method), {
        type: "png",
        errorCorrectionLevel: "H",
        margin: 2,
        color: {
          dark: "#07110d",
          light: "#ffffff",
        },
        width: 720,
      });

      return new Response(buffer, {
        headers: {
          "Content-Type": "image/png",
          "Cache-Control": "private, max-age=120",
        },
      });
    }

    const buffer = await readStoredFile(method.qrFile.storagePath);
    return new Response(buffer, {
      headers: {
        "Content-Type": method.qrFile.mimeType,
        "Cache-Control": "private, max-age=120",
      },
    });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error.message || "Could not load QR image." },
      { status: 500 }
    );
  }
}

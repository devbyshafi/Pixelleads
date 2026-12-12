import { NextResponse } from "next/server";
import QRCode from "qrcode";

import prisma from "@/server/prisma.mjs";
import { buildCryptoQrPayload, cryptoPaymentModelsReady } from "@/server/payments/crypto.mjs";
import { readStoredFile } from "@/server/storage/local-storage.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function isGeneratedQrRoute(value = "", methodId = "") {
  const url = String(value || "").trim().split(/[?#]/)[0];
  return url === `/api/admin/payment-methods/${methodId}/qr` || url === `/api/payments/crypto-methods/${methodId}/qr`;
}

export async function GET(request, context) {
  try {
    if (!cryptoPaymentModelsReady()) {
      return NextResponse.json({ ok: false, error: "Crypto payments are not ready." }, { status: 503 });
    }

    const params = await context.params;
    const method = await prisma.cryptoPaymentMethod.findFirst({
      where: {
        id: params.id,
        isEnabled: true,
      },
      include: {
        qrFile: true,
      },
    });

    if (!method) {
      return NextResponse.json({ ok: false, error: "QR image not found." }, { status: 404 });
    }
    const version = new URL(request.url).searchParams.get("v");
    if (version && version !== String(method.updatedAt.getTime())) {
      return NextResponse.json({ ok: false, error: "Refresh checkout to load the current QR." }, { status: 409 });
    }

    if (method.qrImageUrl && !method.qrFile && !isGeneratedQrRoute(method.qrImageUrl, method.id)) {
      if (!/^(https:\/\/|\/(?![\\/]))/i.test(method.qrImageUrl)) {
        return NextResponse.json({ ok: false, error: "QR image unavailable." }, { status: 404 });
      }
      return NextResponse.redirect(new URL(method.qrImageUrl, request.url));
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
          "Cache-Control": "no-store",
        },
      });
    }

    const buffer = await readStoredFile(method.qrFile.storagePath);
    return new Response(buffer, {
      headers: {
        "Content-Type": method.qrFile.mimeType,
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not load QR image." },
      { status: 500 }
    );
  }
}

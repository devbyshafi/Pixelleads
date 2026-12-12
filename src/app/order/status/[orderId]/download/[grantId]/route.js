import { open } from "node:fs/promises";
import { Readable } from "node:stream";
import { NextResponse } from "next/server";
import prisma from "@/server/prisma.mjs";
import { GUEST_ORDER_COOKIE, hasGuestOrderAccess, isOrderId } from "@/server/orders/guest-access.mjs";
import { resolveAbsoluteStoragePath } from "@/server/storage/local-storage.mjs";

export const runtime = "nodejs";

function unavailable() {
  return new NextResponse("Download unavailable. Return to your order or contact support.", { status: 404 });
}

export async function GET(request, context) {
  const { orderId, grantId } = await context.params;
  if (!isOrderId(grantId) || !hasGuestOrderAccess(orderId, request.cookies.get(GUEST_ORDER_COOKIE)?.value)) {
    return unavailable();
  }

  const condition = {
    id: grantId,
    userId: null,
    revokedAt: null,
    expiresAt: { gt: new Date() },
    downloadCount: { lt: prisma.downloadGrant.fields.maxDownloads },
    orderItem: {
      order: { id: orderId, userId: null, status: "FULFILLED", manualPaymentSubmission: { isNot: null } },
    },
  };
  const grant = await prisma.downloadGrant.findFirst({ where: condition, include: { storedFile: true } });
  if (!grant) return unavailable();

  let file;
  try {
    file = await open(resolveAbsoluteStoragePath(grant.storedFile.storagePath), "r");
    const stat = await file.stat();
    if (!stat.isFile()) return unavailable();

    const claimed = await prisma.$transaction(async (tx) => {
      const result = await tx.downloadGrant.updateMany({
        where: { ...condition, expiresAt: { gt: new Date() } },
        data: { downloadCount: { increment: 1 }, lastDownloadedAt: new Date() },
      });
      if (result.count === 0) return false;
      await tx.downloadEvent.create({ data: { grantId, success: true } });
      return true;
    });
    if (!claimed) return unavailable();

    const filename = grant.storedFile.originalName.replace(/[^\w.-]/g, "-") || "dataset";
    const response = new NextResponse(Readable.toWeb(file.createReadStream()), {
      headers: {
        "Content-Type": grant.storedFile.mimeType || "application/octet-stream",
        "Content-Length": String(stat.size),
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "private, no-store",
      },
    });
    file = null; // The stream closes the file when it finishes.
    return response;
  } catch (error) {
    if (error.code === "ENOENT") return unavailable();
    return new NextResponse("Could not open this download. Try again or contact support.", { status: 500 });
  } finally {
    await file?.close();
  }
}

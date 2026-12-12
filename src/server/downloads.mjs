import crypto from "node:crypto";

import prisma from "./prisma.mjs";

function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export async function createDownloadGrant({
  userId,
  guestEmail,
  orderItemId,
  storedFileId,
  expiresInHours = 72,
  maxDownloads = 5,
  db = prisma,
}) {
  const token = crypto.randomBytes(24).toString("hex");
  const tokenHash = hashToken(token);
  const expiresAt = new Date(Date.now() + expiresInHours * 60 * 60 * 1000);

  const grant = await db.downloadGrant.create({
    data: {
      userId: userId || null,
      guestEmail: userId ? null : guestEmail,
      orderItemId,
      storedFileId,
      tokenHash,
      expiresAt,
      maxDownloads,
    },
  });

  return {
    grant,
    token,
  };
}

export async function rotateDownloadGrantToken({
  grantId,
  userId,
  expiresAt,
}) {
  const token = crypto.randomBytes(24).toString("hex");
  const tokenHash = hashToken(token);

  const grant = await prisma.downloadGrant.updateMany({
    where: {
      id: grantId,
      userId,
      revokedAt: null,
      expiresAt: { gt: new Date() },
      orderItem: { order: { status: "FULFILLED" } },
    },
    data: { tokenHash },
  });

  if (grant.count === 0) {
    return null;
  }

  return {
    token,
    expiresAt,
  };
}

export async function resolveDownloadGrant(token, userId) {
  const tokenHash = hashToken(token);
  const grant = await prisma.downloadGrant.findUnique({
    where: { tokenHash },
    include: {
      storedFile: true,
      orderItem: true,
    },
  });

  if (!grant) {
    return null;
  }

  if (!userId || grant.userId !== userId) {
    return null;
  }

  if (grant.revokedAt || grant.expiresAt < new Date() || grant.downloadCount >= grant.maxDownloads) {
    return null;
  }

  return grant;
}

export async function recordDownloadEvent({ grantId, userId, ipAddress, userAgent, success = true }) {
  return prisma.$transaction(async (tx) => {
    const claimed = await tx.downloadGrant.updateMany({
      where: {
        id: grantId, userId, revokedAt: null, expiresAt: { gt: new Date() },
        downloadCount: { lt: prisma.downloadGrant.fields.maxDownloads },
        orderItem: { order: { status: "FULFILLED" } },
      },
      data: {
        downloadCount: { increment: success ? 1 : 0 },
        lastDownloadedAt: success ? new Date() : undefined,
      },
    });
    if (!claimed.count) return false;
    await tx.downloadEvent.create({ data: { grantId, userId, ipAddress, userAgent, success } });
    return true;
  });
}

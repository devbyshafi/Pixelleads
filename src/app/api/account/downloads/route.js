import { NextResponse } from "next/server";

import { requireApiUser } from "@/server/auth/api.mjs";
import { API_SCOPE } from "@/server/auth/roles.mjs";
import { rotateDownloadGrantToken } from "@/server/downloads.mjs";
import { getDownloadsForUser } from "@/server/orders/service.mjs";

export async function GET(request) {
  const authResult = await requireApiUser(request, {
    scopes: [API_SCOPE.DOWNLOADS_READ],
  });
  if (!authResult.ok) {
    return authResult.response;
  }

  const downloads = await getDownloadsForUser(authResult.user.id);
  const hydrated = await Promise.all(
    downloads.map(async (grant) => {
      const rotated = await rotateDownloadGrantToken({
        grantId: grant.id,
        expiresAt: grant.expiresAt,
        userId: authResult.user.id,
      });

      return {
        id: grant.id,
        downloadCount: grant.downloadCount,
        maxDownloads: grant.maxDownloads,
        expiresAt: grant.expiresAt.toISOString(),
        createdAt: grant.createdAt.toISOString(),
        datasetTitle: grant.orderItem.dataset?.title || grant.orderItem.title,
        datasetSlug: grant.orderItem.dataset?.slug || null,
        fileName: grant.storedFile.originalName,
        accessUrl: rotated
          ? `/api/downloads/${grant.id}?token=${rotated.token}`
          : null,
        accessExpiresAt: rotated?.expiresAt?.toISOString() || null,
      };
    })
  );

  return NextResponse.json({ ok: true, downloads: hydrated });
}

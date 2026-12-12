import fs from "node:fs";
import { Readable } from "node:stream";

import { NextResponse } from "next/server";

import { requireApiUser } from "@/server/auth/api.mjs";
import { API_SCOPE } from "@/server/auth/roles.mjs";
import { recordDownloadEvent, resolveDownloadGrant } from "@/server/downloads.mjs";
import { resolveAbsoluteStoragePath } from "@/server/storage/local-storage.mjs";

export async function GET(request, context) {
  const authResult = await requireApiUser(request, {
    scopes: [API_SCOPE.DOWNLOADS_READ],
  });
  if (!authResult.ok) {
    return authResult.response;
  }

  const params = await context.params;
  const { searchParams } = new URL(request.url);
  const token = searchParams.get("token") || "";

  try {
    const grant = await resolveDownloadGrant(token, authResult.user.id);

    if (!grant || grant.id !== params.grantId) {
      return NextResponse.json(
        { ok: false, error: "Download link is invalid or expired." },
        { status: 404 }
      );
    }

    const absolutePath = resolveAbsoluteStoragePath(grant.storedFile.storagePath);
    const stat = await fs.promises.stat(absolutePath);
    const claimed = await recordDownloadEvent({
      grantId: grant.id,
      userId: authResult.user.id,
      ipAddress: request.headers.get("x-forwarded-for"),
      userAgent: request.headers.get("user-agent"),
      success: true,
    });

    if (!claimed) return NextResponse.json({ ok: false, error: "Download unavailable." }, { status: 404 });
    const filename = grant.storedFile.originalName.replace(/[^\w.-]/g, "-") || "dataset";
    return new NextResponse(Readable.toWeb(fs.createReadStream(absolutePath)), {
      headers: {
        "Content-Type": grant.storedFile.mimeType || "application/octet-stream",
        "Content-Length": String(stat.size),
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Download failed. Contact support." },
      { status: 500 }
    );
  }
}

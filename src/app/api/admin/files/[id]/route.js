import { NextResponse } from "next/server";

import { requireApiRoles } from "@/server/auth/api.mjs";
import { ADMIN_ROLES, API_SCOPE } from "@/server/auth/roles.mjs";
import prisma from "@/server/prisma.mjs";
import { readStoredFile } from "@/server/storage/local-storage.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request, context) {
  const authResult = await requireApiRoles(request, ADMIN_ROLES, [API_SCOPE.ADMIN_ORDERS]);
  if (!authResult.ok) return authResult.response;

  try {
    const params = await context.params;
    const file = await prisma.storedFile.findUnique({
      where: { id: params.id },
    });

    if (!file) {
      return NextResponse.json({ ok: false, error: "File not found." }, { status: 404 });
    }

    const buffer = await readStoredFile(file.storagePath);
    return new Response(buffer, {
      headers: {
        "Content-Type": file.mimeType,
        "Content-Disposition": `inline; filename="${file.originalName.replaceAll('"', "")}"`,
        "Cache-Control": "private, max-age=60",
      },
    });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error.message || "Could not load file." },
      { status: 500 }
    );
  }
}

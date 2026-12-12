import { NextResponse } from "next/server";

import { requireApiRoles } from "@/server/auth/api.mjs";
import { ADMIN_ROLES, API_SCOPE } from "@/server/auth/roles.mjs";
import { invalidateCatalog } from "@/server/catalog/cache.mjs";
import { uploadFields } from "@/server/catalog/admin.mjs";
import { canBuildPreviewForFile } from "@/server/catalog/preview.mjs";
import { DatasetExists, slugifyDataset, createOrUpdateDatasetUpload } from "@/server/catalog/mutations.mjs";
import { logError } from "@/server/logging.mjs";

export const runtime = "nodejs";

export async function POST(request) {
  const authResult = await requireApiRoles(request, ADMIN_ROLES, [API_SCOPE.ADMIN_CATALOG]);
  if (!authResult.ok) {
    return authResult.response;
  }

  try {
    const formData = await request.formData();
    const title = String(formData.get("title") || "").trim();
    const slug = String(formData.get("slug") || "").trim();
    const subtitle = String(formData.get("subtitle") || "").trim();
    const description = String(formData.get("description") || "").trim();
    const amountValue = String(formData.get("amount") || "").trim();
    const sourceFile = formData.get("file");
    const sampleFile = formData.get("sample");

    if (!title || (!sourceFile?.size && !sampleFile?.size)) {
      return NextResponse.json(
        { ok: false, error: "Enter a title and choose a sample or a full source file." },
        { status: 400 }
      );
    }

    const parsed = uploadFields.safeParse({ title, slug, subtitle: subtitle || null, description: description || null });
    if (!parsed.success || !slugifyDataset(slug || title)) {
      return NextResponse.json({ ok: false, error: "Check the title, description and slug. A slug needs letters or numbers." }, { status: 400 });
    }
    if (!canBuildPreviewForFile(sampleFile?.size ? sampleFile.name : sourceFile.name)) {
      return NextResponse.json({ ok: false, error: "Use a CSV or XLSX file for the preview." }, { status: 400 });
    }
    if (amountValue) {
      return NextResponse.json({ ok: false, error: "Set prices in the pricing manager." }, { status: 400 });
    }

    const dataset = await createOrUpdateDatasetUpload({
      ...parsed.data,
      replaceId: formData.get("replaceId"),
      replaceUpdatedAt: formData.get("replaceUpdatedAt"),
      sourceFile: sourceFile?.size ? sourceFile : null,
      sampleFile: sampleFile?.size ? sampleFile : null,
      createdById: authResult.user.id,
    });

    await invalidateCatalog();
    return NextResponse.json({ ok: true, dataset });
  } catch (error) {
    if (error instanceof DatasetExists) {
      return NextResponse.json({ ok: false, error: error.message, existing: error.existing }, { status: 409 });
    }
    if (["P2002", "P2025"].includes(error.code)) {
      return NextResponse.json({ ok: false, error: "This dataset changed. Check the catalog before retrying." }, { status: 409 });
    }
    logError("admin.dataset.upload.failed", error);
    return NextResponse.json(
      { ok: false, error: "Could not confirm the upload. Check the catalog before retrying." },
      { status: 500 }
    );
  }
}

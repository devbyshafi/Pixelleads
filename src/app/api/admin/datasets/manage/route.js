import { NextResponse } from "next/server";
import { countries } from "@/lib/market.mjs";
import { requireApiRoles } from "@/server/auth/api.mjs";
import { ADMIN_ROLES, API_SCOPE } from "@/server/auth/roles.mjs";
import { applyCatalogEdit, canEditPrices, catalogEditSchema, CatalogConflict, requiresPriceAccess } from "@/server/catalog/admin.mjs";
import { invalidateCatalog } from "@/server/catalog/cache.mjs";
import { logError } from "@/server/logging.mjs";
import prisma from "@/server/prisma.mjs";

const schema = catalogEditSchema(countries);
const errorResponse = (status, error) => NextResponse.json({ ok: false, error }, { status });

export async function GET(request) {
  const auth = await requireApiRoles(request, ADMIN_ROLES, [API_SCOPE.ADMIN_CATALOG]);
  if (!auth.ok) return auth.response;
  const options = await prisma.dataset.findMany({
    where: { OR: [{ featuredRank: { not: null } }, { status: "PUBLISHED", currentVersionId: { not: null } }] },
    select: { id: true, title: true, displayName: true, slug: true, featuredRank: true, status: true, currentVersionId: true },
  });
  const choices = options.map((row) => ({
    id: row.id, name: row.displayName || row.title, slug: row.slug, featuredRank: row.featuredRank,
    available: row.status === "PUBLISHED" && Boolean(row.currentVersionId),
  })).sort((a, b) => a.name.localeCompare(b.name, "en"));
  return NextResponse.json({ ok: true, choices }, { headers: { "Cache-Control": "private, no-store" } });
}

export async function PATCH(request) {
  const auth = await requireApiRoles(request, ADMIN_ROLES, [API_SCOPE.ADMIN_CATALOG]);
  if (!auth.ok) return auth.response;
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return errorResponse(415, "Send a JSON request.");
  }
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const field = issue.path.filter((key) => typeof key === "string").at(-1);
    return errorResponse(400, field ? "Check " + field + ". " + issue.message : issue.message);
  }
  const edit = parsed.data;
  if (requiresPriceAccess(edit) && !canEditPrices(auth.user)) {
    return errorResponse(403, "Only an owner, admin or finance user may edit pricing.");
  }

  try {
    await prisma.$transaction((tx) => applyCatalogEdit(tx, edit, auth.user.id), {
      isolationLevel: "Serializable", timeout: 12000,
    });
    await invalidateCatalog();
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof CatalogConflict || ["P2002", "P2025", "P2034"].includes(error.code)) {
      return errorResponse(409, new CatalogConflict().message);
    }
    logError("admin.catalog.update.failed", error);
    return errorResponse(500, "Could not confirm this change. Refresh the catalog to check before retrying.");
  }
}

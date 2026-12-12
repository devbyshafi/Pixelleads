import { redirect } from "next/navigation";
import { requireApiRoles } from "../auth/api.mjs";
import { requireAdmin } from "../auth/session.mjs";
import { ADMIN_ROLES, API_SCOPE, hasAnyRole } from "../auth/roles.mjs";

const audiences = { newsletter: ["OWNER", "ADMIN"], support: ADMIN_ROLES, quotes: ADMIN_ROLES };

export async function requireWorkspace(area) {
  const user = await requireAdmin();
  if (!hasAnyRole(user.roles, audiences[area])) redirect("/admin");
  return user;
}

export async function authorizeWorkspace(request, area) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return { ok: false, response: Response.json({ error: "Use JSON." }, { status: 415 }) };
  }
  const scope = area === "newsletter" ? API_SCOPE.ADMIN_USERS : API_SCOPE.ADMIN_ORDERS;
  return requireApiRoles(request, audiences[area], [scope]);
}

export function failure(error, status = 400) {
  return Response.json({ ok: false, error }, { status });
}

export function pageNumber(value) {
  const page = Number(value);
  return Number.isInteger(page) && page > 0 && page <= 100000 ? page : 1;
}

export function dateLabel(value) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  }).format(value);
}

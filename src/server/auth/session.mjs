import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { auth } from "@/auth";
import { ADMIN_ROLES, hasAnyRole } from "./roles.mjs";

export async function getSessionUser() {
  const session = await auth();
  return session?.user || null;
}

export async function requireUser() {
  const user = await getSessionUser();
  if (!user) {
    const headersList = await headers();
    const destination = headersList.get("x-pixelleads-return-to") || "/account";
    redirect(`/login?callbackUrl=${encodeURIComponent(destination)}`);
  }
  return user;
}

export async function requireAdmin() {
  const user = await requireUser();
  if (!hasAnyRole(user.roles || [], ADMIN_ROLES)) {
    redirect("/account");
  }
  return user;
}

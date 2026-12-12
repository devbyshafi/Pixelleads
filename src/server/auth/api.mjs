/**
 * PIXELLEADS AUTH CORE
 * REVALIDATED: 2026-05-11 23:34
 */
import { NextResponse } from "next/server";

import { auth } from "@/auth";

import { authenticateApiToken } from "./service.mjs";
import { hasAllScopes, hasAnyRole, scopesForRoles } from "./roles.mjs";

function extractBearerToken(request) {
  const header = request?.headers?.get("authorization") || "";
  if (!header.toLowerCase().startsWith("bearer ")) {
    return "";
  }

  return header.slice(7).trim();
}

export async function tryResolveApiAuth(request) {
  const bearerToken = extractBearerToken(request);
  if (bearerToken) {
    const tokenAuth = await authenticateApiToken(bearerToken);
    if (tokenAuth?.user?.id) {
      return {
        ok: true,
        authType: tokenAuth.authType,
        tokenId: tokenAuth.tokenId,
        user: tokenAuth.user,
      };
    }
    return { ok: false };
  }

  const session = await auth();
  if (session?.user?.id) {
    const scopes = session.user.scopes || scopesForRoles(session.user.roles || []);
    return {
      ok: true,
      authType: "session",
      user: {
        ...session.user,
        scopes,
      },
    };
  }

  return { ok: false };
}

export async function getApiUser(request) {
  const result = await tryResolveApiAuth(request);
  return result.ok ? result.user : null;
}

export async function resolveApiAuth(request) {
  const result = await tryResolveApiAuth(request);
  if (result.ok) {
    return result;
  }

  return {
    ok: false,
    response: NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 }),
  };
}

export async function requireApiUser(request, options = {}) {
  const { scopes = [], roles = [] } = options;
  const result = await resolveApiAuth(request);
  if (!result.ok) {
    return result;
  }

  if (roles.length > 0 && !hasAnyRole(result.user.roles || [], roles)) {
    return {
      ok: false,
      response: NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 }),
    };
  }

  if (!hasAllScopes(result.user.scopes || [], scopes)) {
    return {
      ok: false,
      response: NextResponse.json({ ok: false, error: "Insufficient scope" }, { status: 403 }),
    };
  }

  return result;
}

export async function requireApiRoles(request, roles, scopes = []) {
  return requireApiUser(request, { roles, scopes });
}

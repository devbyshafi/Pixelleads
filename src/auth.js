import crypto from "node:crypto";

import bcrypt from "bcryptjs";
import { cookies } from "next/headers";

import { validateAuthRuntimeEnv } from "@/server/env.mjs";
import prisma from "@/server/prisma.mjs";
import { normalizeRoles, scopesForRoles } from "@/server/auth/roles.mjs";

validateAuthRuntimeEnv();

export const SESSION_COOKIE_NAME =
  process.env.NODE_ENV === "production"
    ? "__Secure-pixelleads_session"
    : "pixelleads_session";

const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;

export function getSessionCookieOptions(expires) {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires,
  };
}

function normalizeSessionUser(user) {
  const roles = normalizeRoles(user.roleAssignments || []);
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    company: user.company,
    roles,
    scopes: scopesForRoles(roles),
  };
}

export async function authenticateCredentials(email, password) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  const normalizedPassword = String(password || "");
  if (!normalizedEmail || !normalizedPassword) {
    return null;
  }

  const user = await prisma.user.findUnique({
    where: { email: normalizedEmail },
    include: {
      roleAssignments: true,
    },
  });

  if (!user?.passwordHash) {
    return null;
  }

  const valid = await bcrypt.compare(normalizedPassword, user.passwordHash);
  if (!valid) {
    return null;
  }

  return normalizeSessionUser(user);
}

export async function createUserSession(userId) {
  const sessionToken = crypto.randomBytes(32).toString("hex");
  const expires = new Date(Date.now() + SESSION_TTL_MS);

  await prisma.session.create({
    data: {
      sessionToken,
      userId,
      expires,
    },
  });

  return {
    sessionToken,
    expires,
  };
}

export async function destroyUserSession(sessionToken) {
  if (!sessionToken) {
    return;
  }

  await prisma.session.deleteMany({
    where: {
      sessionToken,
    },
  });
}

export async function getSessionByToken(sessionToken) {
  if (!sessionToken) {
    return null;
  }

  const session = await prisma.session.findUnique({
    where: { sessionToken },
    include: {
      user: {
        include: {
          roleAssignments: true,
        },
      },
    },
  });

  if (!session?.user) {
    return null;
  }

  if (session.expires < new Date()) {
    await destroyUserSession(sessionToken);
    return null;
  }

  return {
    id: session.id,
    expires: session.expires,
    user: normalizeSessionUser(session.user),
  };
}

export async function auth() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get(SESSION_COOKIE_NAME)?.value || "";
  return getSessionByToken(sessionToken);
}

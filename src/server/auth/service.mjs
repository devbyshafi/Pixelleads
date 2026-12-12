import crypto from "node:crypto";

import bcrypt from "bcryptjs";

import { writeAuditLog } from "@/server/audit.mjs";
import { queuePasswordResetEmail, queueStaffInviteEmail } from "@/server/email.mjs";
import { appEnv } from "@/server/env.mjs";
import prisma from "@/server/prisma.mjs";

import { ROLE, normalizeRoles, normalizeScopes, scopesForRoles } from "./roles.mjs";

function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

function createOpaqueToken(prefix) {
  return `${prefix}_${crypto.randomBytes(24).toString("hex")}`;
}

function ensureRole(role) {
  if (!Object.values(ROLE).includes(role)) {
    throw new Error("Invalid role.");
  }
  return role;
}

function summarizeApiToken(record) {
  return {
    id: record.id,
    name: record.name,
    scopes: normalizeScopes(record.scopes),
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
    expiresAt: record.expiresAt,
    lastUsedAt: record.lastUsedAt,
    revokedAt: record.revokedAt,
    createdById: record.createdById,
  };
}

export async function createApiToken({
  userId,
  name,
  scopes,
  createdById = null,
  expiresInDays = 30,
}) {
  const normalizedName = String(name || "").trim();
  if (!normalizedName) {
    throw new Error("Token name is required.");
  }

  const normalizedScopes = normalizeScopes(scopes);
  if (normalizedScopes.length === 0) {
    throw new Error("At least one token scope is required.");
  }

  const plainTextToken = createOpaqueToken("pltk");
  const expiresAt =
    expiresInDays && Number(expiresInDays) > 0
      ? new Date(Date.now() + Number(expiresInDays) * 24 * 60 * 60 * 1000)
      : null;

  const apiToken = await prisma.apiToken.create({
    data: {
      userId,
      createdById,
      name: normalizedName,
      tokenHash: hashToken(plainTextToken),
      scopes: normalizedScopes,
      expiresAt,
    },
  });

  await writeAuditLog({
    actorUserId: createdById || userId,
    action: "auth.api_token.created",
    entityType: "ApiToken",
    entityId: apiToken.id,
    metadata: {
      userId,
      scopes: normalizedScopes,
      expiresAt: apiToken.expiresAt,
    },
  });

  return {
    plainTextToken,
    apiToken: summarizeApiToken(apiToken),
  };
}

export async function listApiTokensForUser(userId) {
  const apiTokens = await prisma.apiToken.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });

  return apiTokens.map(summarizeApiToken);
}

export async function revokeApiToken({
  tokenId,
  actorUserId,
  userId = null,
}) {
  const where = {
    id: tokenId,
    revokedAt: null,
  };

  if (userId) {
    where.userId = userId;
  }

  const result = await prisma.apiToken.updateMany({
    where,
    data: {
      revokedAt: new Date(),
    },
  });

  if (result.count > 0) {
    await writeAuditLog({
      actorUserId,
      action: "auth.api_token.revoked",
      entityType: "ApiToken",
      entityId: tokenId,
      metadata: {
        userId,
      },
    });
  }

  return result.count;
}

export async function revokeAllApiTokensForUser({
  userId,
  actorUserId,
}) {
  const result = await prisma.apiToken.updateMany({
    where: {
      userId,
      revokedAt: null,
    },
    data: {
      revokedAt: new Date(),
    },
  });

  await writeAuditLog({
    actorUserId,
    action: "auth.api_token.revoked_all",
    entityType: "User",
    entityId: userId,
    metadata: {
      revokedCount: result.count,
    },
  });

  return result.count;
}

export async function authenticateApiToken(token) {
  const normalizedToken = String(token || "").trim();
  if (!normalizedToken) {
    return null;
  }

  const apiToken = await prisma.apiToken.findUnique({
    where: {
      tokenHash: hashToken(normalizedToken),
    },
    include: {
      user: {
        include: {
          roleAssignments: true,
        },
      },
    },
  });

  if (!apiToken?.user) {
    return null;
  }

  if (apiToken.revokedAt) {
    return null;
  }

  if (apiToken.expiresAt && apiToken.expiresAt < new Date()) {
    return null;
  }

  await prisma.apiToken.update({
    where: { id: apiToken.id },
    data: {
      lastUsedAt: new Date(),
    },
  });

  const roles = normalizeRoles(apiToken.user.roleAssignments);

  return {
    authType: "token",
    tokenId: apiToken.id,
    user: {
      id: apiToken.user.id,
      email: apiToken.user.email,
      name: apiToken.user.name,
      company: apiToken.user.company,
      roles,
      scopes: normalizeScopes(apiToken.scopes),
    },
  };
}

export async function getCurrentUserProfile(userId) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      roleAssignments: true,
    },
  });

  if (!user) {
    return null;
  }

  const roles = normalizeRoles(user.roleAssignments);
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    company: user.company,
    roles,
    sessionScopes: scopesForRoles(roles),
  };
}

export async function updateCurrentUserProfile({
  userId,
  name,
  company,
}) {
  const user = await prisma.user.update({
    where: { id: userId },
    data: {
      name: String(name || "").trim() || null,
      company: String(company || "").trim() || null,
    },
    include: {
      roleAssignments: true,
    },
  });

  await writeAuditLog({
    actorUserId: userId,
    action: "user.profile.updated",
    entityType: "User",
    entityId: userId,
  });

  const roles = normalizeRoles(user.roleAssignments);
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    company: user.company,
    roles,
    sessionScopes: scopesForRoles(roles),
  };
}

export async function listUsersForAdmin() {
  const users = await prisma.user.findMany({
    include: {
      roleAssignments: true,
      apiTokens: {
        where: {
          revokedAt: null,
        },
        select: {
          id: true,
        },
      },
      sessions: {
        select: {
          id: true,
          expires: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return users.map((user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    company: user.company,
    createdAt: user.createdAt,
    roles: normalizeRoles(user.roleAssignments),
    activeTokenCount: user.apiTokens.length,
    activeSessionCount: user.sessions.filter((session) => session.expires > new Date()).length,
  }));
}

export async function updateUserRoles({
  targetUserId,
  roles,
  actorUserId,
}) {
  const normalizedRoles = [...new Set((roles || []).map((role) => ensureRole(role)))];
  if (normalizedRoles.length === 0) {
    throw new Error("At least one role is required.");
  }

  const existingUser = await prisma.user.findUnique({
    where: { id: targetUserId },
    include: {
      roleAssignments: true,
    },
  });

  if (!existingUser) {
    throw new Error("User not found.");
  }

  const currentRoles = normalizeRoles(existingUser.roleAssignments);
  if (currentRoles.includes(ROLE.OWNER) && !normalizedRoles.includes(ROLE.OWNER)) {
    const ownerCount = await prisma.roleAssignment.count({
      where: { role: ROLE.OWNER },
    });

    if (ownerCount <= 1) {
      throw new Error("At least one owner must remain assigned.");
    }
  }

  await prisma.$transaction(async (tx) => {
    await tx.roleAssignment.deleteMany({
      where: {
        userId: targetUserId,
        role: {
          notIn: normalizedRoles,
        },
      },
    });

    for (const role of normalizedRoles) {
      await tx.roleAssignment.upsert({
        where: {
          userId_role: {
            userId: targetUserId,
            role,
          },
        },
        update: {},
        create: {
          userId: targetUserId,
          role,
        },
      });
    }
  });

  await writeAuditLog({
    actorUserId,
    action: "admin.user.roles.updated",
    entityType: "User",
    entityId: targetUserId,
    metadata: {
      roles: normalizedRoles,
    },
  });

  const updated = await prisma.user.findUnique({
    where: { id: targetUserId },
    include: { roleAssignments: true },
  });

  return {
    id: updated.id,
    roles: normalizeRoles(updated.roleAssignments),
  };
}

export async function issueInviteToken({
  email,
  name = "",
  company = "",
  role = ROLE.CUSTOMER,
  invitedById = null,
  expiresInHours = 72,
}) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  if (!normalizedEmail) {
    throw new Error("Invite email is required.");
  }

  const inviteRole = ensureRole(role);
  const plainTextToken = createOpaqueToken("plinv");
  const expiresAt = new Date(Date.now() + expiresInHours * 60 * 60 * 1000);

  await prisma.inviteToken.updateMany({
    where: {
      email: normalizedEmail,
      role: inviteRole,
      acceptedAt: null,
      revokedAt: null,
    },
    data: {
      revokedAt: new Date(),
    },
  });

  const invite = await prisma.inviteToken.create({
    data: {
      email: normalizedEmail,
      name: String(name || "").trim() || null,
      company: String(company || "").trim() || null,
      role: inviteRole,
      tokenHash: hashToken(plainTextToken),
      invitedById,
      expiresAt,
    },
  });

  const inviteUrl = `${appEnv.appUrl}/invite/${plainTextToken}`;

  await queueStaffInviteEmail({
    email: normalizedEmail,
    name: invite.name,
    role: inviteRole,
    inviteUrl,
    expiresAt,
  });

  await writeAuditLog({
    actorUserId: invitedById,
    action: "admin.user.invited",
    entityType: "InviteToken",
    entityId: invite.id,
    metadata: {
      email: normalizedEmail,
      role: inviteRole,
      expiresAt,
    },
  });

  return {
    invite,
    inviteUrl,
    plainTextToken,
  };
}

export async function acceptInviteToken({
  token,
  name,
  password,
}) {
  const invite = await prisma.inviteToken.findUnique({
    where: {
      tokenHash: hashToken(String(token || "").trim()),
    },
  });

  if (!invite || invite.revokedAt || invite.acceptedAt || invite.expiresAt < new Date()) {
    throw new Error("Invite is invalid or expired.");
  }

  const passwordHash = await bcrypt.hash(String(password || ""), 12);
  const resolvedName = String(name || "").trim() || invite.name || invite.email.split("@")[0];

  const user = await prisma.$transaction(async (tx) => {
    const nextUser = await tx.user.upsert({
      where: { email: invite.email },
      update: {
        name: resolvedName,
        company: invite.company || undefined,
        passwordHash,
        emailVerified: new Date(),
      },
      create: {
        email: invite.email,
        name: resolvedName,
        company: invite.company || null,
        passwordHash,
        emailVerified: new Date(),
      },
    });

    await tx.roleAssignment.upsert({
      where: {
        userId_role: {
          userId: nextUser.id,
          role: invite.role,
        },
      },
      update: {},
      create: {
        userId: nextUser.id,
        role: invite.role,
      },
    });

    await tx.inviteToken.update({
      where: { id: invite.id },
      data: {
        acceptedAt: new Date(),
        acceptedUserId: nextUser.id,
      },
    });

    await tx.session.deleteMany({
      where: { userId: nextUser.id },
    });

    return nextUser;
  });

  await writeAuditLog({
    actorUserId: user.id,
    action: "auth.invite.accepted",
    entityType: "InviteToken",
    entityId: invite.id,
    metadata: {
      userId: user.id,
      role: invite.role,
    },
  });

  return user;
}

export async function issuePasswordResetToken({
  userId,
  createdById = null,
  expiresInHours = 24,
  selfService = false,
}) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    throw new Error("User not found.");
  }

  const plainTextToken = createOpaqueToken("plreset");
  const expiresAt = new Date(Date.now() + expiresInHours * 60 * 60 * 1000);

  const resetToken = await prisma.$transaction(async (tx) => {
    // Only one valid link per account, including simultaneous requests.
    await tx.$queryRaw`SELECT id FROM "User" WHERE id = ${user.id}::uuid FOR UPDATE`;
    if (selfService) {
      const recent = await tx.passwordResetToken.findFirst({
        where: { userId, createdAt: { gte: new Date(Date.now() - 10 * 60_000) } },
      });
      if (recent || !user.passwordHash) return null;
    }
    await tx.passwordResetToken.updateMany({
      where: { userId, usedAt: null, revokedAt: null },
      data: { revokedAt: new Date() },
    });
    return tx.passwordResetToken.create({
      data: { userId, createdById, tokenHash: hashToken(plainTextToken), expiresAt },
    });
  });
  if (!resetToken) return null;

  const resetUrl = `${appEnv.appUrl}/reset-password/${plainTextToken}`;
  await queuePasswordResetEmail({
    email: user.email,
    name: user.name,
    resetUrl,
    expiresAt,
  });

  await writeAuditLog({
    actorUserId: createdById,
    action: selfService ? "auth.password_reset.requested" : "admin.user.password_reset.issued",
    entityType: "PasswordResetToken",
    entityId: resetToken.id,
    metadata: {
      userId,
      expiresAt,
    },
  });

  return {
    resetToken,
    resetUrl,
    plainTextToken,
  };
}

export async function consumePasswordResetToken({
  token,
  password,
}) {
  const passwordResetToken = await prisma.passwordResetToken.findUnique({
    where: {
      tokenHash: hashToken(String(token || "").trim()),
    },
    include: {
      user: true,
    },
  });

  if (
    !passwordResetToken?.user ||
    passwordResetToken.usedAt ||
    passwordResetToken.revokedAt ||
    passwordResetToken.expiresAt < new Date()
  ) {
    throw new Error("Password reset link is invalid or expired.");
  }

  const passwordHash = await bcrypt.hash(String(password || ""), 12);

  await prisma.$transaction(async (tx) => {
    await tx.user.update({
      where: { id: passwordResetToken.userId },
      data: {
        passwordHash,
        emailVerified: passwordResetToken.user.emailVerified || new Date(),
      },
    });

    // Updating the user first takes the same row lock as issuance. A lost
    // race rolls back this entire transaction, including the password change.
    const claimed = await tx.passwordResetToken.updateMany({
      where: { id: passwordResetToken.id, usedAt: null, revokedAt: null, expiresAt: { gt: new Date() } },
      data: { usedAt: new Date() },
    });
    if (!claimed.count) throw new Error("Password reset link is invalid or expired.");

    await tx.session.deleteMany({
      where: {
        userId: passwordResetToken.userId,
      },
    });
  });

  await writeAuditLog({
    actorUserId: passwordResetToken.userId,
    action: "auth.password_reset.consumed",
    entityType: "PasswordResetToken",
    entityId: passwordResetToken.id,
    metadata: {
      userId: passwordResetToken.userId,
    },
  });

  return passwordResetToken.user;
}

export async function bootstrapOwnerInvite({
  email,
  name = "Shafi",
  company = "",
}) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  if (!normalizedEmail) {
    throw new Error("Owner email is required.");
  }

  const user = await prisma.user.upsert({
    where: { email: normalizedEmail },
    update: {
      name,
      company: company || undefined,
    },
    create: {
      email: normalizedEmail,
      name,
      company: company || null,
    },
  });

  await prisma.roleAssignment.upsert({
    where: {
      userId_role: {
        userId: user.id,
        role: ROLE.OWNER,
      },
    },
    update: {},
    create: {
      userId: user.id,
      role: ROLE.OWNER,
    },
  });

  const invite = await issueInviteToken({
    email: normalizedEmail,
    name,
    company,
    role: ROLE.OWNER,
    invitedById: user.id,
  });

  return {
    user,
    inviteUrl: invite.inviteUrl,
  };
}

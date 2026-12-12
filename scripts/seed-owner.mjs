#!/usr/bin/env node

import crypto from "node:crypto";

import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const email = process.env.SEED_OWNER_EMAIL;
const password = process.env.SEED_OWNER_PASSWORD;
const name = process.env.SEED_OWNER_NAME || "Shafi";
const company = process.env.SEED_OWNER_COMPANY || "";
const appUrl =
  process.env.APP_URL ||
  process.env.NEXTAUTH_URL ||
  process.env.NEXT_PUBLIC_APP_URL ||
  "http://localhost:3000";

if (!email) {
  console.error("SEED_OWNER_EMAIL is required.");
  process.exit(1);
}

function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

async function main() {
  const user = await prisma.user.upsert({
    where: { email },
    update: {
      name,
      company: company || undefined,
    },
    create: {
      email,
      name,
      company: company || null,
    },
  });

  await prisma.roleAssignment.upsert({
    where: {
      userId_role: {
        userId: user.id,
        role: "OWNER",
      },
    },
    update: {},
    create: {
      userId: user.id,
      role: "OWNER",
    },
  });

  if (password) {
    const passwordHash = await bcrypt.hash(password, 12);
    await prisma.user.update({
      where: { id: user.id },
      data: {
        passwordHash,
        emailVerified: new Date(),
      },
    });

    console.log(`Seeded owner account with password for ${email}`);
    console.log("This mode is only for emergency bootstrap. Rotate the password immediately after login.");
    return;
  }

  const inviteToken = `plinv_${crypto.randomBytes(24).toString("hex")}`;
  const expiresAt = new Date(Date.now() + 72 * 60 * 60 * 1000);

  await prisma.inviteToken.updateMany({
    where: {
      email,
      role: "OWNER",
      acceptedAt: null,
      revokedAt: null,
    },
    data: {
      revokedAt: new Date(),
    },
  });

  await prisma.inviteToken.create({
    data: {
      email,
      name,
      company: company || null,
      role: "OWNER",
      tokenHash: hashToken(inviteToken),
      invitedById: user.id,
      expiresAt,
    },
  });

  console.log(`Bootstrapped owner invite for ${email}`);
  console.log(`Invite URL: ${appUrl}/invite/${inviteToken}`);
  console.log(`Expires At: ${expiresAt.toISOString()}`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });

import { PrismaClient } from "@prisma/client";

import { requireDatabaseUrl } from "./env.mjs";

requireDatabaseUrl();

const globalForPrisma = globalThis;

export const prisma =
  globalForPrisma.__pixelleadsPrisma ||
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.__pixelleadsPrisma = prisma;
}

export default prisma;

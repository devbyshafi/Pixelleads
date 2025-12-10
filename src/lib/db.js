// /src/lib/db.js
import { PrismaClient } from "@prisma/client";

/**
 * Avoid creating multiple Prisma instances in dev (Next.js hot reload).
 * Reuse a single global connection if available.
 */
const globalForPrisma = globalThis;

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export default prisma;

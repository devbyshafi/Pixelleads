import prisma from "./prisma.mjs";

export async function writeAuditLog({
  actorUserId = null,
  action,
  entityType,
  entityId = null,
  metadata = null,
  db = prisma,
}) {
  if (!action || !entityType) {
    return null;
  }

  return db.auditLog.create({
    data: {
      actorUserId,
      action,
      entityType,
      entityId,
      metadata,
    },
  });
}

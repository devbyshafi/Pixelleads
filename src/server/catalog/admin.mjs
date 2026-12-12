import { z } from "zod";
import { pricingGroups, validPriceSteps, featureSlots } from "../../lib/admin-catalog.mjs";
import { getDatasetPricing } from "../../lib/dataset-pricing.js";
import { ROLE, hasAnyRole } from "../auth/roles.mjs";
import { writeAuditLog } from "../audit.mjs";

export function canEditPrices(user) {
  return hasAnyRole(user.roles, [ROLE.OWNER, ROLE.ADMIN, ROLE.FINANCE]);
}

const uniqueIds = (ids) => new Set(ids).size === ids.length;
const text = (max) => z.string().trim().min(1).max(max).refine((s) => !/\p{Cc}/u.test(s), "Remove control characters.");
const slots = z.array(z.string().uuid().nullable()).length(6)
  .refine((ids) => uniqueIds(ids.filter(Boolean)), "Each listing can only appear once.");
const steps = z.array(z.number().int()).length(3)
  .refine(validPriceSteps, "Enter three positive values in increasing order.");
const timestamp = z.string().datetime();

export const uploadFields = z.strictObject({
  title: text(200),
  slug: z.string().trim().max(80),
  subtitle: text(300).nullable(),
  description: z.string().trim().max(5000).nullable(),
});

export function catalogEditSchema(countries) {
  const changes = z.strictObject({
    displayName: text(200).optional(),
    subtitle: text(300).nullable().optional(),
    description: z.string().trim().min(1).max(5000).nullable().optional(),
    tags: z.array(text(60)).max(30).refine((tags) => uniqueIds(tags.map((tag) => tag.toLowerCase())),
      "Remove duplicate tags.").optional(),
    industry: text(100).nullable().optional(),
    audience: z.enum(["B2B", "B2C"]).nullable().optional(),
    country: z.string().regex(/^[A-Z]{2}$/).refine((code) => Object.hasOwn(countries, code),
      "Select a valid country.").nullable().optional(),
    pricingGroup: z.enum(pricingGroups).optional(),
    verified: z.boolean().optional(),
  }).refine((fields) => Object.keys(fields).length > 0, "Make a change before saving.");

  return z.discriminatedUnion("action", [
    z.strictObject({
      action: z.literal("edit"),
      rows: z.array(z.strictObject({ id: z.string().uuid(), updatedAt: timestamp, changes }))
        .min(1).max(20).refine((rows) => uniqueIds(rows.map((row) => row.id)), "Select each listing once."),
    }),
    z.strictObject({
      action: z.literal("pricing"), group: z.enum(pricingGroups),
      updatedAt: timestamp, quantities: steps, amountCents: steps,
    }),
    z.strictObject({ action: z.literal("featured"), slots, expected: slots }),
  ]);
}

export class CatalogConflict extends Error {
  constructor() {
    super("The catalog changed while you were editing. Refresh to review the latest version.");
  }
}
export function requiresPriceAccess(edit) {
  return edit.action === "pricing" || (edit.action === "edit" && edit.rows.some(({ changes }) => changes.pricingGroup));
}

async function editRows(db, rows, actorUserId) {
  const current = await db.dataset.findMany({
    where: { id: { in: rows.map((row) => row.id) } },
    select: { id: true, title: true, tags: true, pricingGroup: true },
  });
  if (current.length !== rows.length) throw new CatalogConflict();

  for (const { id, updatedAt, changes } of rows) {
    const { verified, ...data } = changes;
    if (verified !== undefined) data.verifiedAt = verified ? new Date() : null;
    const before = current.find((item) => item.id === id);
    // Freeze legacy pricing before any search metadata changes.
    if (!before.pricingGroup && !data.pricingGroup) {
      data.pricingGroup = getDatasetPricing(before.title, before.tags).type;
    }
    const result = await db.dataset.updateMany({ where: { id, updatedAt }, data });
    if (!result.count) throw new CatalogConflict();
    await writeAuditLog({
      db, actorUserId, action: "admin.dataset.edited", entityType: "Dataset", entityId: id,
      metadata: { fields: Object.keys(data), ...(data.pricingGroup && {
        previousGroup: before.pricingGroup, pricingGroup: data.pricingGroup,
      }) },
    });
  }
}

async function editPrices(db, { group, updatedAt, quantities, amountCents }, actorUserId) {
  const previous = await db.pricingTier.findUnique({ where: { group }, select: { quantities: true, amountCents: true } });
  const data = { quantities, amountCents };
  const result = await db.pricingTier.updateMany({ where: { group, updatedAt }, data });
  if (!result.count) throw new CatalogConflict();
  await writeAuditLog({
    db, actorUserId, action: "admin.pricing.edited", entityType: "PricingTier", entityId: group,
    metadata: { previous, ...data },
  });
}

async function editFeatured(db, { slots, expected }, actorUserId) {
  const current = await db.dataset.findMany({
    where: { featuredRank: { not: null } }, select: { id: true, featuredRank: true },
  });
  if (featureSlots(current).some((id, i) => id !== expected[i])) throw new CatalogConflict();
  const changed = current.filter(({ id, featuredRank }) => slots[featuredRank - 1] !== id);
  if (changed.length) {
    await db.dataset.updateMany({ where: { id: { in: changed.map((row) => row.id) } }, data: { featuredRank: null } });
  }
  for (const [i, id] of slots.entries()) {
    if (!id || id === expected[i]) continue;
    const result = await db.dataset.updateMany({
      where: { id, status: "PUBLISHED", currentVersionId: { not: null } }, data: { featuredRank: i + 1 },
    });
    if (!result.count) throw new CatalogConflict();
  }
  await writeAuditLog({
    db, actorUserId, action: "admin.catalog.featured", entityType: "Dataset",
    metadata: { previous: expected, slots },
  });
}

// Caller supplies the serializable transaction so stale rows roll back the whole batch.
export async function applyCatalogEdit(db, edit, actorUserId) {
  if (edit.action === "pricing") return editPrices(db, edit, actorUserId);
  if (edit.action === "featured") return editFeatured(db, edit, actorUserId);
  return editRows(db, edit.rows, actorUserId);
}

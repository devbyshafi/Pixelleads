// Run from the project root with node --env-file=.env --test tests/admin-catalog.test.mjs
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import test from "node:test";
import { Client } from "pg";
import { featureSlots, parsePriceCents, validPriceSteps } from "../src/lib/admin-catalog.mjs";
import { datasetOffer } from "../src/lib/dataset-pricing.js";
import { countries } from "../src/lib/market.mjs";

test("currency inputs preserve cents and reject malformed or unordered price steps", () => {
  assert.deepEqual(["75", "7.5", "3.09", "0.01"].map(parsePriceCents), [7500, 750, 309, 1]);
  for (const value of ["", "1.001", "-1", "1e5", "USD 5", "1,000"]) {
    assert.equal(parsePriceCents(value), null);
  }
  assert.ok(validPriceSteps([1, 3, 5]));
  for (const steps of [[1, 3], [1, 2, 2], [0, 1, 2], [1, 3, 2], [1, 2, 2147483648]]) {
    assert.equal(validPriceSteps(steps), false);
  }
});

test("catalog changes are atomic, versioned, audited and visible to other workers", async (t) => {
  const url = new URL(process.env.DATABASE_URL);
  assert.ok(["localhost", "127.0.0.1", "[::1]"].includes(url.hostname), "Use a local test database");
  const schema = "pl_catalog_test_" + randomBytes(8).toString("hex");
  const db = new Client({ connectionString: url.toString() });
  await db.connect();
  let prisma;
  let created = false;
  t.after(async () => {
    await prisma?.$disconnect();
    try {
      if (created) await db.query('DROP SCHEMA "' + schema + '" CASCADE');
    } finally {
      await db.end();
    }
  });
  await db.query('CREATE SCHEMA "' + schema + '"');
  created = true;
  url.searchParams.set("schema", schema);
  process.env.DATABASE_URL = url.toString();
  execFileSync(process.execPath, ["node_modules/prisma/build/index.js", "migrate", "deploy"], {
    windowsHide: true, stdio: "pipe", timeout: 45000,
  });
  prisma = (await import("../src/server/prisma.mjs")).default;
  const [current] = await prisma.$queryRaw`SELECT current_schema() AS name`;
  assert.equal(current.name, schema);
  const { applyCatalogEdit, canEditPrices, catalogEditSchema, CatalogConflict, requiresPriceAccess } =
    await import("../src/server/catalog/admin.mjs");
  const { cachedIndex } = await import("../src/server/catalog/cache.mjs");
  const validate = catalogEditSchema(countries);
  const actor = await prisma.user.create({ data: { email: "catalog-staff@example.invalid" } });
  const apply = (update) => prisma.$transaction((tx) => applyCatalogEdit(tx, validate.parse(update), actor.id),
    { isolationLevel: "Serializable" });
  const draft = (row, changes) => ({ id: row.id, updatedAt: row.updatedAt.toISOString(), changes });
  const dataset = async (slug) => {
    const row = await prisma.dataset.create({ data: { slug, title: slug, status: "PUBLISHED" } });
    const version = await prisma.datasetVersion.create({ data: { datasetId: row.id, version: 1 } });
    return prisma.dataset.update({ where: { id: row.id }, data: { currentVersionId: version.id } });
  };
  const first = await dataset("estonia");
  const second = await dataset("costa-rica");
  const firstRow = () => prisma.dataset.findUniqueOrThrow({ where: { id: first.id }, include: { pricingTier: true } });

  for (const changes of [{ slug: "another" }, { status: "PUBLISHED" }, { tags: ["dupe", "DUPE"] },
    { country: "ZZ" }, { pricingGroup: "Basic" }, { audience: "Other" }, {}, { verifiedAt: new Date().toISOString() }]) {
    assert.equal(validate.safeParse({ action: "edit", rows: [draft(first, changes)] }).success, false);
  }
  assert.equal(canEditPrices({ roles: ["OPS"] }), false);
  assert.equal(canEditPrices({ roles: ["FINANCE"] }), true);
  assert.equal(requiresPriceAccess({ action: "edit", rows: [draft(first, { pricingGroup: "Premium" })] }), true);

  // Do not invalidate the process-local cache manually. Simulate commits from another process.
  let loads = 0;
  const index = () => cachedIndex(async () => ++loads);
  await Promise.all([index(), index(), index()]);
  assert.equal(loads, 1);
  const edit = { action: "edit", rows: [draft(first, { displayName: "Estonia sample", tags: ["crypto"], country: "EE" })] };
  await apply(edit);
  const result = await firstRow();
  assert.equal(result.slug, "estonia");
  assert.equal(result.displayName, "Estonia sample");
  assert.equal(result.pricingGroup, "Standard");
  assert.equal(await index(), 2);

  await assert.rejects(apply({ action: "edit", rows: [draft(second, { tags: ["stale"] }), ...edit.rows] }), CatalogConflict);
  assert.equal(await prisma.auditLog.count(), 1);
  assert.deepEqual((await prisma.dataset.findUniqueOrThrow({ where: { id: second.id } })).tags, []);

  const tier = { action: "pricing", group: "Standard", quantities: [15000, 75000, 150000],
    amountCents: [5501, 21002, 42503], updatedAt: result.pricingTier.updatedAt.toISOString() };
  await apply(tier);
  await assert.rejects(apply(tier), CatalogConflict);
  assert.equal(await index(), 3);
  assert.deepEqual(datasetOffer(await firstRow()).options[0], { records: 15000, amount: 55.01 });

  const slots = [null, second.id, first.id, null, null, null];
  const empty = featureSlots([]);
  await apply({ action: "featured", expected: empty, slots });
  assert.deepEqual(featureSlots(await prisma.dataset.findMany()), slots);
  await assert.rejects(apply({ action: "featured", expected: empty, slots }), CatalogConflict);
  const swapped = [null, first.id, second.id, null, null, null];
  await apply({ action: "featured", expected: slots, slots: swapped });
  assert.deepEqual(featureSlots(await prisma.dataset.findMany()), swapped);
  assert.equal(validate.safeParse({ action: "featured", expected: swapped, slots: [first.id, ...swapped.slice(1)] }).success, false);
  assert.equal(await index(), 4);
  await prisma.datasetVersion.update({ where: { id: first.currentVersionId }, data: { previewStatus: "READY" } });
  assert.equal(await index(), 5);
  await prisma.dataset.update({ where: { id: first.id }, data: { status: "ARCHIVED" } });
  assert.equal(await index(), 6);
  assert.equal(await prisma.auditLog.count({ where: { actorUserId: actor.id } }), 4);
});

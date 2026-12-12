// Run from the project root with node --env-file=.env --test tests/manual-checkout.test.mjs
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { randomBytes, randomUUID } from "node:crypto";
import { mkdtemp, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { Client } from "pg";

test("manual checkout retries share one proof, review, and delivery", async (t) => {
  const url = new URL(process.env.DATABASE_URL);
  assert.ok(["localhost", "127.0.0.1", "[::1]"].includes(url.hostname), "Use a local test database");
  const schema = "pl_retry_test_" + randomBytes(8).toString("hex");
  const db = new Client({ connectionString: url.toString() });
  await db.connect();
  let created = false;
  let storage;
  let prisma;
  const temp = await realpath(tmpdir());
  t.after(async () => {
    await prisma?.$disconnect();
    try {
      if (created) await db.query(`DROP SCHEMA "${schema}" CASCADE`);
    } finally {
      await db.end();
      if (storage && path.dirname(await realpath(storage)) === temp && path.basename(storage).startsWith(schema)) {
        await rm(storage, { recursive: true, force: true });
      }
    }
  });

  await db.query(`CREATE SCHEMA "${schema}"`);
  created = true;
  url.searchParams.set("schema", schema);
  storage = await mkdtemp(path.join(temp, schema));
  // Set both before importing any services, which initialize Prisma and storage on load.
  process.env.DATABASE_URL = url.toString();
  process.env.APP_STORAGE_ROOT = storage;
  process.env.EMAIL_MODE = "preview";
  delete process.env.PIXELLEADS_ETHEREUM_RPC_URL;
  execFileSync(process.execPath, ["node_modules/prisma/build/index.js", "migrate", "deploy"], {
    windowsHide: true, stdio: "pipe", timeout: 45000,
  });
  prisma = (await import("../src/server/prisma.mjs")).default;
  const [current] = await prisma.$queryRaw`SELECT current_schema() AS name`;
  assert.equal(current.name, schema);
  const { createManualCryptoOrder, reviewManualPayment, CheckoutConflict } = await import("../src/server/payments/crypto.mjs");
  const { fulfillAdminOrder, updateAdminOrder, AdminOrderConflict } = await import("../src/server/admin/service.mjs");

  const actor = await prisma.user.create({ data: { email: "reviewer@example.invalid" } });
  const method = await prisma.cryptoPaymentMethod.create({
    data: { label: "Fixture", code: "TEST", coin: "USDT", network: "TRC20", walletAddress: "TEST-ONLY" },
  });
  const dataset = await prisma.dataset.create({
    data: {
      slug: "fixture", title: "Example", status: "PUBLISHED",
      prices: { create: { amount: 75, currency: "USD" } },
    },
  });
  const version = await prisma.datasetVersion.create({ data: { datasetId: dataset.id, version: 1, rowCount: 25000 } });
  await prisma.dataset.update({ where: { id: dataset.id }, data: { currentVersionId: version.id } });
  const key = randomUUID();
  const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jh1sAAAAASUVORK5CYII=", "base64");
  function submit(email = "customer@example.invalid") {
    const request = new Request("http://localhost/api/payments/manual-order", { headers: { "Idempotency-Key": key } });
    const formData = new FormData();
    for (const [field, value] of Object.entries({
      contactName: "Test buyer", contactEmail: email, requirements: "Test dataset with example fields",
      cryptoMethodId: method.id, slug: dataset.slug, records: "25000", amount: "75", currency: "USD",
    })) formData.set(field, value);
    formData.set("proofFile", new File([png], "proof.png", { type: "image/png" }));
    return createManualCryptoOrder({ request, formData });
  }

  const receipts = await Promise.all(Array.from({ length: 5 }, () => submit()));
  const { orderId } = receipts[0];
  assert.ok(receipts.every((receipt) => receipt.orderId === orderId));
  assert.equal(await prisma.order.count(), 1);
  assert.equal(await prisma.payment.count(), 1);
  assert.equal(await prisma.manualPaymentSubmission.count(), 1);
  assert.equal(await prisma.storedFile.count(), 1);
  await assert.rejects(submit("different@example.invalid"), CheckoutConflict);
  await prisma.cryptoPaymentMethod.update({ where: { id: method.id }, data: { isEnabled: false } });
  assert.deepEqual(await submit(), receipts[0]);

  const action = { orderId, actorUserId: actor.id };
  for (const status of ["PAID", "PROCESSING", "REFUNDED"]) {
    await assert.rejects(updateAdminOrder({ ...action, status }), AdminOrderConflict);
  }
  await Promise.all([1, 2].map(() => reviewManualPayment({ ...action, action: "verify" })));
  await assert.rejects(fulfillAdminOrder(action), /Full source file required/);
  assert.equal((await prisma.order.findUniqueOrThrow({ where: { id: orderId } })).status, "PAID");
  await prisma.datasetVersion.update({
    where: { id: version.id },
    data: {
      sourceFile: { create: {
        kind: "DATASET_SOURCE", storagePath: "fixture.csv", originalName: "fixture.csv",
        mimeType: "text/csv", sizeBytes: 1, checksumSha256: "test",
      } },
    },
  });
  await assert.rejects(fulfillAdminOrder(action), /missing or has changed/);
  await writeFile(path.join(storage, "fixture.csv"), "1");
  await Promise.all([1, 2, 3].map(() => fulfillAdminOrder(action)));
  assert.equal(await prisma.downloadGrant.count(), 1);
  for (const event of ["manual_payment.submitted", "admin.manual_payment.verified", "admin.order.fulfilled"]) {
    assert.equal(await prisma.auditLog.count({ where: { entityId: orderId, action: event } }), 1);
  }
  await assert.rejects(updateAdminOrder({ ...action, status: "PAID", expectedStatus: "PAID" }), AdminOrderConflict);

  const { getOrderStatus, presentOrderStatus } = await import("../src/server/orders/status.mjs");
  const { billingDocument } = await import("../src/server/orders/billing.mjs");
  const { checkoutQuote } = await import("../src/server/orders/quotes.mjs");
  const { inspectOrderPayment } = await import("../src/server/payments/detection.mjs");
  const { priceCart } = await import("../src/server/orders/cart.mjs");
  await prisma.cryptoPaymentMethod.update({ where: { id: method.id }, data: { isEnabled: true } });

  function checkout(fields, { idempotencyKey = randomUUID(), userId = null } = {}) {
    const request = new Request("http://localhost/api/payments/manual-order", { headers: { "Idempotency-Key": idempotencyKey } });
    const formData = new FormData();
    for (const [name, value] of Object.entries({
      cryptoMethodId: method.id, contactName: "Test buyer", contactEmail: "customer@example.invalid",
      requirements: "Example regions and attributes", currency: "USD", ...fields,
    })) formData.set(name, value);
    formData.set("proofFile", new File([png], "test.png", { type: "image/png" }));
    return createManualCryptoOrder({ request, formData, userId });
  }

  const tier = await prisma.pricingTier.create({ data: {
    group: "Fixture", quantities: [500, 1500], amountCents: [5012, 9634],
  } });
  const second = await prisma.dataset.create({ data: {
    slug: "fixture-two", title: "Fixture two", status: "PUBLISHED", pricingGroup: tier.group,
  } });
  const secondVersion = await prisma.datasetVersion.create({ data: {
    dataset: { connect: { id: second.id } }, version: 1, rowCount: 500,
    sourceFile: { create: {
      kind: "DATASET_SOURCE", storagePath: "second.csv", originalName: "second.csv",
      mimeType: "text/csv", sizeBytes: 2, checksumSha256: "test",
    } },
  } });
  await prisma.dataset.update({ where: { id: second.id }, data: { currentVersionId: secondVersion.id } });
  await writeFile(path.join(storage, "second.csv"), "22");
  const entries = [{ slug: dataset.slug, records: 25000 }, { slug: second.slug, records: 500 }];
  const cart = { orderKind: "CART", cart: JSON.stringify(entries), amount: "125.12" };
  await t.test("cart validates stale or invalid selections before creating any order", async () => {
    const preview = await priceCart(entries.map((item) => ({ ...item, records: 0 })), { preview: true });
    assert.equal(preview.total, 125.12);
    assert.deepEqual(preview.lines.map((item) => item.records), [25000, 500]);
    assert.equal(preview.orderItems, undefined);
    for (const override of [
      { amount: "1" }, { currency: "XYZ" }, { currency: "" }, { slug: dataset.slug }, { cart: "[]" },
      { cart: JSON.stringify([entries[0], entries[0]]) },
      { cart: JSON.stringify([{ slug: second.slug, records: 100 }]) },
      { cart: JSON.stringify([{ slug: second.slug, records: 0 }]) },
      { cart: JSON.stringify([{ slug: "unpublished", records: 25000 }]) },
    ]) await assert.rejects(checkout({ ...cart, ...override }), CheckoutConflict);
    assert.equal(await prisma.order.count(), 1);
  });

  await t.test("concurrent cart proof and review produce one order, two grants and one set of email previews", async () => {
    const opts = { idempotencyKey: randomUUID() };
    const receipts = await Promise.all([1, 2, 3].map(() => checkout(cart, opts)));
    const id = receipts[0].orderId;
    assert.ok(receipts.every((item) => item.orderId === id));
    assert.equal(await prisma.order.count(), 2);
    await assert.rejects(checkout({ ...cart, cart: JSON.stringify([...entries].reverse()) }, opts), CheckoutConflict);
    assert.equal(await getOrderStatus(id, { userId: actor.id }), null);
    const pending = await getOrderStatus(id, { guestAccess: true });
    assert.equal(pending.items.length, 2);
    assert.equal(+pending.totalAmount, 125.12);
    assert.equal(billingDocument(pending, "receipt"), null);
    assert.match(billingDocument(pending, "invoice"), /Fixture two/);
    await Promise.all([1, 2].map(() => reviewManualPayment({ orderId: id, action: "verify", actorUserId: actor.id })));
    const completed = await getOrderStatus(id, { guestAccess: true });
    assert.equal(completed.status, "FULFILLED");
    assert.match(billingDocument(completed, "receipt"), /125.12/);
    const { downloads } = presentOrderStatus(completed);
    assert.equal(downloads.length, 2);
    assert.equal(new Set(downloads.map((item) => item.itemId)).size, 2);
    await prisma.downloadGrant.update({ where: { id: downloads[0].id }, data: { expiresAt: new Date(0) } });
    const expired = await getOrderStatus(id, { guestAccess: true });
    assert.equal(presentOrderStatus(expired).downloads.length, 1);
    const previews = await prisma.jobRun.findMany({ where: { name: "email.preview", payload: { path: ["orderId"], equals: id } } });
    assert.deepEqual(previews.map((item) => item.payload.tag).sort(), ["order-delivered", "order-received", "order-verified"]);
  });

  await t.test("nonmatching quantity holds the cart until the correct file is supplied for that item", async () => {
    const larger = [entries[0], { slug: second.slug, records: 1500 }];
    const { orderId } = await checkout({ ...cart, cart: JSON.stringify(larger), amount: "171.34" }, { userId: actor.id });
    const action = { orderId, actorUserId: actor.id };
    await reviewManualPayment({ ...action, action: "verify" });
    assert.equal(await getOrderStatus(orderId, { guestAccess: true }), null);
    const order = await getOrderStatus(orderId, { userId: actor.id });
    assert.equal(order.status, "PAID");
    const itemId = order.items.find((item) => item.quantity === 1500).id;
    const file = new File(["fixture"], "larger.csv", { type: "text/csv" });
    const deliver = (records) => fulfillAdminOrder({ ...action, delivery: { actorUserId: actor.id, files: [{ itemId, file, records }] } });
    await assert.rejects(deliver(500), /confirmed/);
    assert.equal(await prisma.downloadGrant.count({ where: { orderItemId: itemId } }), 0);
    await deliver(1500);
    const completed = await getOrderStatus(orderId, { userId: actor.id });
    assert.equal(presentOrderStatus(completed).downloads.length, 2);
    const grant = await prisma.downloadGrant.findFirstOrThrow({ where: { orderItemId: itemId }, include: { storedFile: true } });
    assert.equal(grant.storedFile.kind, "DELIVERY_EXPORT");
    assert.equal(grant.storedFile.originalName, file.name);
  });

  await t.test("only the owner can check out an approved, unexpired quote and retries cannot double-bill", async () => {
    const request = await prisma.customOrderRequest.create({ data: {
      userId: actor.id, status: "APPROVED", contactName: "Buyer", contactEmail: actor.email, brief: "Required audience and region",
    } });
    const quote = await prisma.quote.create({ data: {
      requestId: request.id, summary: "Custom list", status: "APPROVED", amount: 123.45, expiresAt: new Date(0),
    } });
    const fields = { orderKind: "CUSTOM_DATABASE", quoteId: quote.id, amount: "123.45" };
    const userId = actor.id;
    await assert.rejects(checkout(fields, { userId }), CheckoutConflict);
    await prisma.quote.update({ where: { id: quote.id }, data: { expiresAt: new Date(Date.now() + 3600000) } });
    await assert.rejects(checkout(fields), CheckoutConflict);
    await assert.rejects(checkout(fields, { userId: randomUUID() }), CheckoutConflict);
    await assert.rejects(checkout({ ...fields, amount: 5 }, { userId }), CheckoutConflict);
    const keys = [randomUUID(), randomUUID()];
    const attempts = await Promise.allSettled(keys.map((idempotencyKey) => checkout(fields, { userId, idempotencyKey })));
    const accepted = attempts.findIndex((attempt) => attempt.status === "fulfilled");
    assert.notEqual(accepted, -1);
    assert.ok(attempts[1 - accepted].reason instanceof CheckoutConflict);
    const id = attempts[accepted].value.orderId;
    assert.equal((await checkoutQuote(quote.id, userId)).orderId, id);
    assert.equal((await checkout(fields, { idempotencyKey: keys[accepted], userId })).orderId, id);
    await reviewManualPayment({ orderId: id, actorUserId: actor.id, action: "verify" });
    assert.equal((await prisma.quote.findUniqueOrThrow({ where: { id: quote.id } })).status, "PAID");
    assert.equal((await prisma.customOrderRequest.findUniqueOrThrow({ where: { id: request.id } })).status, "PAID");
    await assert.rejects(checkout(fields, { userId }), CheckoutConflict);
    await fulfillAdminOrder({ orderId: id, actorUserId: actor.id });
    assert.equal((await prisma.customOrderRequest.findUniqueOrThrow({ where: { id: request.id } })).status, "DELIVERED");
  });

  await t.test("a wallet edit cannot leave a stale QR or silently overwrite a newer change", async () => {
    const { upsertCryptoPaymentMethod } = await import("../src/server/payments/crypto.mjs");
    const payload = {
      label: "Demo", code: "TEST_QR", coin: "DEMO", network: "TEST", walletAddress: "first-address",
      qrImageUrl: "/qr.png", isEnabled: false,
    };
    const saved = await upsertCryptoPaymentMethod({ actorUserId: actor.id, payload });
    const edit = (changes) => upsertCryptoPaymentMethod({
      methodId: saved.id, actorUserId: actor.id, payload: { ...payload, updatedAt: saved.updatedAt, ...changes },
    });
    await assert.rejects(edit({ walletAddress: "changed" }), /Replace the old QR/);
    await assert.rejects(edit({ updatedAt: new Date(0).toISOString() }), /wallet changed/);
    await assert.rejects(edit({ qrImageUrl: "http://provider.invalid" }), /secure HTTPS/);
    assert.ok((await edit({ walletAddress: "changed", qrImageUrl: "" })).generatedQr);
  });

  await t.test("repeated Ethereum hashes alert the reviewer without ever approving a proof", async () => {
    const eth = await prisma.cryptoPaymentMethod.create({ data: {
      code: "ETH", coin: "ETH", network: "ETHEREUM", walletAddress: "0x" + "f".repeat(40), label: "Mock Ethereum",
    } });
    const fields = { ...cart, cryptoMethodId: eth.id, transactionHash: "0x" + "a".repeat(64) };
    const first = await checkout(fields);
    const options = { rpcUrl: "", fetchImpl: () => assert.fail("Unexpected provider request") };
    assert.equal((await inspectOrderPayment(prisma, first.orderId, options)).status, "disabled");
    const other = await checkout({ ...fields, transactionHash: fields.transactionHash.toUpperCase() });
    assert.equal((await inspectOrderPayment(prisma, first.orderId, options)).status, "duplicate");
    await reviewManualPayment({ orderId: other.orderId, actorUserId: actor.id, action: "reject" });
    assert.equal((await inspectOrderPayment(prisma, first.orderId, options)).status, "disabled");
    assert.equal((await getOrderStatus(first.orderId, { guestAccess: true })).status, "PENDING_PAYMENT");
  });
});

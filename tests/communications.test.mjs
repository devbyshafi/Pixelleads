// Run with Node 24 from the project root: node --env-file=.env --test tests/communications.test.mjs
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { randomBytes, randomUUID } from "node:crypto";
import { registerHooks } from "node:module";
import test from "node:test";
import { Client } from "pg";

test("communications workflow in a disposable local schema", async (t) => {
  const url = new URL(process.env.DATABASE_URL);
  assert.ok(["localhost", "127.0.0.1", "[::1]"].includes(url.hostname), "Use a local test database");
  const schema = "pl_mail_test_" + randomBytes(8).toString("hex");
  const db = new Client({ connectionString: url.toString() });
  await db.connect();
  let created = false;
  let prisma;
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
  Object.assign(process.env, {
    DATABASE_URL: url.toString(), APP_URL: "http://localhost:3123", EMAIL_MODE: "preview",
    AUTH_SECRET: randomBytes(48).toString("hex"),
  });
  execFileSync(process.execPath, ["node_modules/prisma/build/index.js", "migrate", "deploy"], {
    windowsHide: true, stdio: "pipe", timeout: 45000,
  });

  // Resolve the app's aliases and simulate a browser with no session cookie.
  // The admin API is exercised with actual database-backed API tokens.
  const hooks = registerHooks({
    resolve(specifier, context, next) {
      if (specifier === "@/auth") return { url: "data:text/javascript,export async function auth(){return null}", shortCircuit: true };
      if (specifier.startsWith("@/")) return next(new URL("../src/" + specifier.slice(2), import.meta.url).href, context);
      if (["next/navigation", "next/headers", "next/server"].includes(specifier)) return next(specifier + ".js", context);
      return next(specifier, context);
    },
  });
  t.after(() => hooks.deregister());
  prisma = (await import("../src/server/prisma.mjs")).default;
  const [current] = await prisma.$queryRaw`SELECT current_schema() AS name`;
  assert.equal(current.name, schema);
  const auth = await import("../src/server/auth/service.mjs");
  const mail = await import("../src/server/email.mjs");
  const links = await import("../src/server/mail-links.mjs");
  const quotes = await import("../src/server/quotes.mjs");
  const { checkoutQuote } = await import("../src/server/orders/quotes.mjs");
  const admin = await prisma.user.create({ data: {
    email: "admin@example.invalid", roleAssignments: { create: { role: "ADMIN" } },
  } });
  const buyer = await prisma.user.create({ data: {
    email: "customer@example.invalid", passwordHash: "fixture", roleAssignments: { create: { role: "CUSTOMER" } },
  } });
  const scopes = ["admin:orders", "admin:users"];
  const token = await auth.createApiToken({ userId: admin.id, scopes, name: "Test admin" });
  const low = await auth.createApiToken({ userId: buyer.id, scopes, name: "Test role check" });
  async function post(path, body, credential = token) {
    const { POST } = await import("../src/app/api/" + path + "/route.js");
    return POST(new Request("http://localhost/api/" + path, {
      method: "POST", body: JSON.stringify(body),
      headers: { "content-type": "application/json", ...(credential ? { authorization: "Bearer " + credential.plainTextToken } : {}) },
    }));
  }
  await t.test("admin workspaces enforce roles even with broad API scopes", async () => {
    for (const path of ["admin/support", "admin/quotes", "admin/newsletter"]) {
      assert.equal((await post(path, {}, null)).status, 401);
      assert.equal((await post(path, {}, low)).status, 403);
    }
  });

  await t.test("contact, WhatsApp, refund, staff notes, assignment and stale reply handling", async () => {
    assert.equal((await post("contact", "bad form", null)).status, 400);
    const customer = { name: "Customer", email: buyer.email };
    assert.equal((await post("contact", { ...customer, message: "Contact me" }, null)).status, 200);
    assert.equal((await post("contact", { contactMethod: "whatsapp", name: "Test", phone: "+123456789", message: "Hello" }, null)).status, 200);
    assert.equal((await post("sendRefundEmail", { ...customer, orderId: randomUUID(), reason: "Review please" }, null)).status, 200);
    assert.equal(await prisma.supportThread.count(), 3);
    const row = () => prisma.supportThread.findFirstOrThrow({ where: { category: "REFUND" } });
    const thread = await row();
    assert.equal(thread.orderId, null);
    const identity = { id: thread.id, version: thread.updatedAt.toISOString() };
    const assign = await post("admin/support", { ...identity, action: "assign", status: "OPEN", assignedToId: admin.id });
    assert.equal(assign.status, 200);
    assert.equal((await row()).assignedToId, admin.id);
    const reply = { ...identity, action: "reply", body: "Thanks" };
    assert.equal((await post("admin/support", reply)).status, 409);
    for (const action of ["note", "reply"]) {
      const result = await post("admin/support", { ...reply, action, version: (await row()).updatedAt.toISOString() });
      assert.equal(result.status, 200);
    }
    assert.equal(await prisma.supportMessage.count({ where: { threadId: thread.id } }), 3);
  });

  await t.test("legacy requests also use the preview-only mail queue", async () => {
    const request = { name: "Buyer", email: buyer.email };
    assert.equal((await post("order", request, null)).status, 400);
    assert.equal((await post("order", { ...request, category: "Retail", region: "Asia" }, null)).status, 200);
    assert.equal((await post("orders/email", request, null)).status, 200);
    assert.equal(await prisma.customOrderRequest.count(), 2);
    assert.equal((await prisma.jobRun.findMany()).filter((job) => job.payload.tag === "custom-order-internal").length, 2);
  });

  await t.test("campaign preview, unsubscribe suppression, tampering and idempotency", async () => {
    const { subscribeToNewsletter } = await import("../src/app/newsletter-actions.js");
    async function subscribe(email) {
      const form = new FormData();
      form.set("email", email);
      assert.equal((await subscribeToNewsletter({}, form)).ok, true);
    }
    await subscribe(buyer.email);
    await subscribe(admin.email);
    const path = "admin/newsletter";
    assert.equal((await post(path, { action: "unsubscribe", email: admin.email })).status, 200);
    await subscribe(admin.email);
    assert.equal(await prisma.newsletterSignup.count({ where: { unsubscribedAt: null } }), 1);
    const content = { subject: "May update", body: "<img> This month" };
    const { id } = await (await post(path, { action: "draft", ...content })).json();
    assert.ok(id);
    const queue = { id, action: "queue", ...content, recipients: 1 };
    assert.equal((await post(path, { ...queue, recipients: 2 })).status, 409);
    assert.equal((await post(path, { ...queue, subject: "Old subject" })).status, 409);
    assert.equal((await post(path, queue)).status, 200);
    assert.equal((await post(path, queue)).status, 409);
    const campaign = await prisma.newsletterCampaign.findUniqueOrThrow({ where: { id } });
    assert.equal(campaign.status, "PREVIEW");
    const message = mail.campaignMessage(campaign, buyer.email);
    assert.doesNotMatch(message.html, /<img>|customer@example/);
    const token = new URL(message.unsubscribe).searchParams.get("token");
    assert.equal(links.subscriberEmail(token), buyer.email);
    assert.equal(links.subscriberEmail("AA" + token), null);
    assert.deepEqual(await mail.sendEmailJob(message), { preview: true });
  });

  await t.test("draft and publish, guest claim, ownership, one approval and checkout amount", async () => {
    const path = "admin/quotes";
    const request = await prisma.customOrderRequest.create({
      data: { contactName: "Customer", contactEmail: buyer.email, brief: "Custom list" },
    });
    const draft = {
      action: "draft", requestId: request.id, expires: "2099-01-01", summary: "Delivery in one week",
      lines: [{ description: "Records", quantity: 3, unitPrice: "10.15" }, { description: "Export", quantity: 1, unitPrice: "0.01" }],
    };
    for (const expires of ["2000-01-01", "2099-02-31"]) {
      assert.equal((await post(path, { ...draft, expires })).status, 409);
    }
    assert.equal((await post(path, { ...draft, lines: [{ ...draft.lines[0], unitPrice: "2.555" }] })).status, 400);
    const { id } = await (await post(path, draft)).json();
    const quote = await prisma.quote.findUniqueOrThrow({ where: { id } });
    assert.equal(Number(quote.amount), 30.46);
    const key = new URL(links.quoteLink(id)).searchParams.get("key");
    assert.equal(await quotes.customerQuote(buyer, id, key), null);
    assert.equal((await post(path, draft)).status, 409);
    const send = { action: "send", id, version: quote.updatedAt.toISOString(), requestId: request.id };
    assert.equal((await post(path, send)).status, 200);
    assert.equal((await post(path, send)).status, 409);
    assert.equal(await quotes.customerQuote(admin, id, key), null);
    assert.equal(await quotes.customerQuote(buyer, id, null), null);
    assert.equal(await quotes.customerQuote(buyer, id, key.slice(1)), null);
    assert.equal((await quotes.customerQuote(buyer, id, key)).status, "SENT");
    assert.equal(await checkoutQuote(id, buyer.id), null);
    const results = await Promise.all([1, 2].map(() => quotes.decideQuote(buyer, id, key, "APPROVED")));
    assert.equal(results.filter(Boolean).length, 1);
    assert.equal((await quotes.customerQuote(buyer, id)).status, "APPROVED");
    assert.equal((await checkoutQuote(id, buyer.id)).amount, 30.46);
    assert.equal(await checkoutQuote(id, admin.id), null);
    assert.equal((await post(path, draft)).status, 409);
    assert.equal(await quotes.decideQuote(buyer, id, key, "REJECTED"), false);
    const { CustomOrderConflict, deleteAdminCustomOrder, updateAdminCustomOrder } = await import("../src/server/admin/service.mjs");
    const command = { requestId: request.id, actorUserId: admin.id };
    await assert.rejects(deleteAdminCustomOrder(command), CustomOrderConflict);
    await assert.rejects(updateAdminCustomOrder({ ...command, status: "PAID" }), CustomOrderConflict);
    await assert.rejects(updateAdminCustomOrder({ ...command, status: "NEW" }), CustomOrderConflict);
    const assigned = await updateAdminCustomOrder({ ...command, assignedToId: admin.id, status: "APPROVED" });
    assert.equal(assigned.assignedTo.id, admin.id);
    await assert.rejects(updateAdminCustomOrder({ ...command, expectedVersion: request.updatedAt.toISOString(), status: "APPROVED" }), CustomOrderConflict);
  });

  await t.test("password reset cooldown, single use and session invalidation", async () => {
    await prisma.session.create({ data: { sessionToken: "fixture", userId: buyer.id, expires: new Date("2099-01-01") } });
    const issue = () => auth.issuePasswordResetToken({ userId: buyer.id, selfService: true, expiresInHours: 1 });
    const issued = (await Promise.all([issue(), issue()])).filter(Boolean);
    assert.equal(issued.length, 1);
    const token = issued[0].plainTextToken;
    assert.notEqual(issued[0].resetToken.tokenHash, token);
    const consume = () => auth.consumePasswordResetToken({ token, password: "TestFixture!234" });
    const consumed = await Promise.allSettled([consume(), consume()]);
    assert.equal(consumed.filter((r) => r.status === "fulfilled").length, 1);
    assert.equal(await prisma.session.count(), 0);
  });

  await t.test("all order stages, local preview and redacted job records", async () => {
    const order = await prisma.order.create({ data: {
      userId: buyer.id, subtotalAmount: 30.46, totalAmount: 30.46,
      items: { create: { title: "Example", quantity: 1, unitAmount: 30.46, totalAmount: 30.46 } },
    } });
    for (const event of ["received", "verified", "rejected", "delivered"]) {
      assert.deepEqual(await mail.queueOrderUpdate(order.id, event), { preview: true });
    }
    const jobs = await prisma.jobRun.findMany();
    const tags = jobs.map((job) => job.payload.tag);
    for (const tag of ["password-reset", "quote-sent", "order-received", "order-verified", "order-rejected", "order-delivered", "support-reply"]) {
      assert.ok(tags.includes(tag), tag);
    }
    assert.doesNotMatch(JSON.stringify(jobs), /example.invalid|plreset|reset-password|token=|key=|Delivery in one week/);
  });
});

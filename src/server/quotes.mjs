import { z } from "zod";

import prisma from "./prisma.mjs";
import { writeAuditLog } from "./audit.mjs";
import { composeEmail, queueEmail } from "./email.mjs";
import { quoteLink, validKey } from "./mail-links.mjs";

const line = z.object({
  description: z.string().trim().min(2).max(180),
  quantity: z.coerce.number().int().positive().max(100000000),
  unitPrice: z.string().trim().regex(/^\d{1,8}(?:\.\d{1,2})?$/),
});
export const draftInput = z.object({
  action: z.literal("draft"), requestId: z.string().uuid(), id: z.string().uuid().optional(),
  version: z.string().datetime().optional(), summary: z.string().trim().min(5).max(2000),
  lines: z.array(line).min(1).max(20), expires: z.string().regex(/^\d{4}-\d\d-\d\d$/),
});
export const sendInput = z.object({
  action: z.literal("send"), id: z.string().uuid(), requestId: z.string().uuid(), version: z.string().datetime(),
});

export function quoteData({ lines, summary, expires }) {
  const expiresAt = new Date(expires + "T23:59:59.999Z");
  if (!(expiresAt > new Date()) || expiresAt.toISOString().slice(0, 10) !== expires) return null;
  let cents = 0;
  const lineItems = [];
  for (const { description, quantity, unitPrice } of lines) {
    const unitCents = Math.round(Number(unitPrice) * 100);
    const amount = quantity * unitCents;
    if (unitCents < 1 || !Number.isSafeInteger(amount)) return null;
    cents += amount;
    lineItems.push({ description, quantity, unitCents, amount });
  }
  if (cents > 9999999999 || cents < 1) return null;
  return { lineItems, summary, expiresAt, currency: "USD", amount: (cents / 100).toFixed(2) };
}

export function quoteStatus(quote) {
  return quote?.expiresAt && quote.expiresAt <= new Date() && ["SENT", "APPROVED"].includes(quote.status)
    ? "EXPIRED" : quote.status;
}

function ownsRequest(user, quote, key) {
  const { userId, contactEmail } = quote.customOrderRequest;
  if (userId) return userId === user.id;
  return validKey("quote", quote.id, key) && contactEmail.toLowerCase() === user.email.toLowerCase();
}

export async function customerQuote(user, id, key) {
  if (!z.string().uuid().safeParse(id).success) return null;
  const quote = await prisma.quote.findFirst({
    where: { id, status: { not: "DRAFT" } },
    include: { customOrderRequest: { select: { contactName: true, contactEmail: true, status: true, userId: true, company: true } } },
  });
  return quote && ownsRequest(user, quote, key) ? quote : null;
}

async function lockRequest(tx, requestId) {
  await tx.$queryRaw`SELECT id FROM "CustomOrderRequest" WHERE id = ${requestId}::uuid FOR UPDATE`;
  return tx.customOrderRequest.findUnique({ where: { id: requestId }, include: { user: { select: { email: true } } } });
}

export async function prepareQuote(actorUserId, input) {
  const draft = input.action === "draft" ? quoteData(input) : null;
  if (input.action === "draft" && !draft) return null;
  return prisma.$transaction(async (tx) => {
    const request = await lockRequest(tx, input.requestId);
    if (!request || ["PAID", "CLOSED", "DELIVERED"].includes(request.status)) return null;
    // Never supersede an approved order with an outstanding payment.
    const approved = await tx.quote.findMany({ where: { requestId: request.id, status: "APPROVED" } });
    for (const quote of approved) {
      if (quoteStatus(quote) !== "EXPIRED") return null;
      if (await tx.orderItem.findFirst({
        where: { type: "CUSTOM_DATABASE", metadata: { path: ["quoteId"], equals: quote.id }, order: { status: { notIn: ["CANCELLED", "REFUNDED"] } } },
      })) return null;
    }
    const current = await tx.quote.findFirst({ where: { requestId: input.requestId, status: "DRAFT" } });
    if ((current?.id || input.id) && (!current || current.id !== input.id || current.updatedAt.toISOString() !== input.version)) return null;
    let quote;
    if (draft) {
      quote = current ? await tx.quote.update({ where: { id: current.id }, data: draft }) :
        await tx.quote.create({ data: { requestId: request.id, createdById: actorUserId, ...draft } });
    } else {
      if (!current || current.expiresAt <= new Date()) return null;
      await tx.quote.updateMany({ where: { requestId: request.id, status: { in: ["APPROVED", "SENT"] } }, data: { status: "EXPIRED" } });
      quote = await tx.quote.update({ where: { id: current.id }, data: { status: "SENT" } });
      await tx.customOrderRequest.update({ where: { id: request.id }, data: { status: "QUOTED" } });
    }
    await writeAuditLog({ db: tx, action: "quote." + input.action, entityType: "Quote", entityId: quote.id, actorUserId });
    return { quote, request };
  });
}

export async function emailQuote({ quote, request }) {
  return queueEmail(composeEmail({
    to: request.user?.email || request.contactEmail, subject: "Your Pixelleads quote is ready", tag: "quote-sent",
    metadata: { quoteId: quote.id }, label: "Review quote", link: quoteLink(quote.id),
    text: "Sign in or create an account with this email to review your quote.\n\n" + quote.summary +
      "\n\nTotal USD " + Number(quote.amount).toFixed(2) + "\nValid until " + quote.expiresAt.toISOString().slice(0, 10) + " (UTC).",
  }), "quote-" + quote.id);
}

export async function decideQuote(user, id, key, decision) {
  const quote = await customerQuote(user, id, key);
  if (!quote || quoteStatus(quote) !== "SENT" || !["APPROVED", "REJECTED"].includes(decision)) return false;
  return prisma.$transaction(async (tx) => {
    const request = await lockRequest(tx, quote.requestId);
    if (!request || request.status !== "QUOTED" || !ownsRequest(user, { id, customOrderRequest: request }, key)) return false;
    const result = await tx.quote.updateMany({
      where: { id, requestId: request.id, status: "SENT", OR: [{ expiresAt: null }, { expiresAt: { gt: new Date() } }] },
      data: { status: decision, approvedAt: decision === "APPROVED" ? new Date() : null },
    });
    if (!result.count) return false;
    await tx.customOrderRequest.update({
      where: { id: request.id }, data: { userId: user.id, status: decision === "APPROVED" ? "APPROVED" : "QUALIFIED" },
    });
    await writeAuditLog({ db: tx, actorUserId: user.id, action: "quote." + decision.toLowerCase(), entityType: "Quote", entityId: id });
    return true;
  });
}

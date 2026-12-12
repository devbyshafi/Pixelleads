import prisma from "../prisma.mjs";
import { isOrderId } from "./guest-access.mjs";

export async function checkoutQuote(quoteId, userId, db = prisma) {
  if (!userId || !isOrderId(quoteId)) return null;
  const quote = await db.quote.findFirst({
    where: {
      id: quoteId, status: "APPROVED",
      customOrderRequest: { userId, status: "APPROVED" },
      OR: [{ expiresAt: null }, { expiresAt: { gt: new Date() } }],
    },
    select: {
      id: true, amount: true, currency: true, summary: true, expiresAt: true,
      customOrderRequest: { select: { id: true, brief: true, contactName: true, contactEmail: true, desiredFormat: true } },
    },
  });
  if (!quote || !(Number(quote.amount) > 0)) return null;
  const prior = await db.orderItem.findFirst({
    where: {
      type: "CUSTOM_DATABASE", metadata: { path: ["quoteId"], equals: quote.id },
      order: { userId, status: { notIn: ["CANCELLED", "REFUNDED"] } },
    },
    select: { orderId: true },
  });
  return {
    ...quote, amount: Number(quote.amount), expiresAt: quote.expiresAt?.toISOString() || null,
    orderId: prior?.orderId || null,
  };
}

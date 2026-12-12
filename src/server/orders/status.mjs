import prisma from "../prisma.mjs";
import { isOrderId } from "./guest-access.mjs";

export const orderStatusContent = {
  awaiting: { title: "Waiting for payment", detail: "Your order is waiting for payment confirmation." },
  review: { title: "Payment proof received", detail: "Your order is awaiting manual payment review. Check this page for updates." },
  verified: { title: "Payment verified", detail: "Your payment has been approved. We’ll update your order when delivery is ready." },
  preparing: { title: "Preparing delivery", detail: "Your payment has been verified and your order is being prepared." },
  ready: { title: "Download ready", detail: "Your dataset is ready to download." },
  delivered: { title: "Order fulfilled", detail: "Delivery is marked complete. Contact support with your order reference if you need help accessing it." },
  rejected: { title: "Payment proof rejected", detail: "Your payment proof wasn’t approved. Contact support with your order reference for help." },
  cancelled: { title: "Order canceled", detail: "This order has been canceled. Contact support with your order reference if you need help." },
  refunded: { title: "Order refunded", detail: "This order is marked as refunded." },
};

export async function getOrderStatus(orderId, { userId, guestAccess }) {
  if (!isOrderId(orderId)) return null;
  const allowed = [];
  if (userId) allowed.push({ userId });
  if (guestAccess) allowed.push({ userId: null, manualPaymentSubmission: { isNot: null } });
  if (!allowed.length) return null;

  return prisma.order.findFirst({
    where: { id: orderId, OR: allowed },
    select: {
      id: true,
      userId: true,
      status: true,
      totalAmount: true,
      createdAt: true,
      paidAt: true,
      fulfilledAt: true,
      updatedAt: true,
      currency: true,
      manualPaymentSubmission: { select: { reviewStatus: true, coin: true, network: true, reviewedAt: true, contactName: true, company: true } },
      items: {
        select: {
          id: true,
          title: true,
          type: true,
          quantity: true,
          totalAmount: true,
          downloadGrants: {
            where: { revokedAt: null },
            select: { id: true, userId: true, expiresAt: true, downloadCount: true, maxDownloads: true },
          },
        },
      },
    },
  });
}

export function presentOrderStatus(order) {
  if (order.status === "REFUNDED") return { state: "refunded", downloads: [] };
  if (order.status === "CANCELLED") {
    const state = order.manualPaymentSubmission?.reviewStatus === "REJECTED" ? "rejected" : "cancelled";
    return { state, downloads: [] };
  }
  if (order.status === "FULFILLED") {
    const downloads = order.items.flatMap((item) => item.downloadGrants
      .filter((grant) => grant.userId === order.userId && grant.downloadCount < grant.maxDownloads && grant.expiresAt > new Date())
      .map(({ id, expiresAt, maxDownloads, downloadCount }) => ({ id, itemId: item.id, title: item.title, expiresAt, remaining: maxDownloads - downloadCount })));
    return { state: downloads.length ? "ready" : "delivered", downloads };
  }
  if (order.status === "PAID") return { state: "verified", downloads: [] };
  if (order.status === "PROCESSING") return { state: "preparing", downloads: [] };
  const state = order.manualPaymentSubmission?.reviewStatus === "PENDING" ? "review" : "awaiting";
  return { state, downloads: [] };
}

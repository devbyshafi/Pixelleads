import { createStoredFileRecord } from "../catalog/mutations.mjs";
import { hasFullSource, hasMatchingSource } from "../catalog/delivery.mjs";
import Stripe from "stripe";

import { stat } from "node:fs/promises";
import { queueOrderUpdate } from "../email.mjs";
import { resolveAbsoluteStoragePath } from "../storage/local-storage.mjs";
import { writeAuditLog } from "../audit.mjs";
import { appEnv } from "../env.mjs";
import { createDownloadGrant } from "../downloads.mjs";
import { getQueue, QUEUE_NAMES } from "../queue.mjs";
import prisma from "../prisma.mjs";
import { identifyTrafficVisitor } from "../traffic/service.mjs";
import { datasetOffer, orderQuantity } from "../../lib/dataset-pricing.js";

let stripeClient = null;

function getStripeClient() {
  if (!appEnv.stripeSecretKey) {
    throw new Error("Stripe is not configured.");
  }

  if (!stripeClient) {
    stripeClient = new Stripe(appEnv.stripeSecretKey);
  }

  return stripeClient;
}

export async function createCheckoutForDataset({ userId, slug, records, visitorKey }) {
  const stripe = getStripeClient();
  const dataset = await prisma.dataset.findFirst({
    where: {
      slug,
      status: "PUBLISHED",
    },
    include: {
      pricingTier: true,
      currentVersion: {
        include: {
          sourceFile: true,
        },
      },
      prices: {
        where: { isActive: true },
        orderBy: { createdAt: "desc" },
        take: 1,
      },
    },
  });

  if (!dataset?.currentVersion) {
    throw new Error("Dataset is not available for purchase.");
  }

  const activePrice = dataset.prices[0];
  if (!activePrice) {
    throw new Error("Dataset pricing is not configured.");
  }

  const finalRecords = orderQuantity(dataset, records);
  if (!finalRecords || !hasMatchingSource({ datasetVersion: dataset.currentVersion, quantity: finalRecords })) {
    throw new Error("Dataset is not available for purchase.");
  }
  const finalAmount = datasetOffer({ ...dataset, price: activePrice }).options.find((item) => item.records === finalRecords).amount;

  const order = await prisma.order.create({
    data: {
      userId: userId || null,
      status: "PENDING_PAYMENT",
      currency: activePrice.currency,
      subtotalAmount: finalAmount,
      totalAmount: finalAmount,
      items: {
        create: {
          datasetId: dataset.id,
          datasetVersionId: dataset.currentVersion.id,
          title: dataset.title,
          quantity: finalRecords,
          unitAmount: finalAmount / finalRecords,
          totalAmount: finalAmount,
        },
      },
      payments: {
        create: {
          provider: "STRIPE",
          status: "PENDING",
          amount: finalAmount,
          currency: activePrice.currency,
          userId: userId || null,
        },
      },
    },
    include: {
      items: true,
    },
  });

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    success_url: `${appEnv.appUrl}/order/success?id={CHECKOUT_SESSION_ID}&orderId=${order.id}`,
    cancel_url: `${appEnv.appUrl}/checkout?slug=${encodeURIComponent(slug)}&checkout=cancelled`,
    customer_creation: "always",
    payment_method_types: ["card"],
    metadata: {
      orderId: order.id,
      userId,
      datasetSlug: slug,
      volume: finalRecords,
      visitorKey: visitorKey || "",
    },
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: activePrice.currency.toLowerCase(),
          unit_amount: Math.round(Number(finalAmount) * 100),
          product_data: {
            name: `${dataset.title} (${new Intl.NumberFormat().format(finalRecords)} Records)`,
            description: dataset.subtitle || dataset.description || undefined,
          },
        },
      },
    ],
  });

  await prisma.order.update({
    where: { id: order.id },
    data: {
      stripeCheckoutSessionId: session.id,
    },
  });

  await prisma.payment.updateMany({
    where: { orderId: order.id },
    data: {
      providerRef: session.id,
    },
  });

  return {
    orderId: order.id,
    sessionId: session.id,
    url: session.url,
  };
}

export async function handleStripeCheckoutCompleted(checkoutSession) {
  const orderId = checkoutSession.metadata?.orderId;
  if (!orderId) {
    return;
  }

  await prisma.$transaction(async (tx) => {
    await tx.order.update({
      where: { id: orderId },
      data: {
        status: "PAID",
        paidAt: new Date(),
        stripePaymentIntentId: checkoutSession.payment_intent ? String(checkoutSession.payment_intent) : null,
      },
    });

    await tx.payment.updateMany({
      where: { orderId },
      data: {
        status: "PAID",
        providerRef: checkoutSession.payment_intent ? String(checkoutSession.payment_intent) : checkoutSession.id,
        paidAt: new Date(),
        payload: checkoutSession,
      },
    });
  });

  const visitorKey = checkoutSession.metadata?.visitorKey;
  const customerEmail = checkoutSession.customer_details?.email || checkoutSession.customer_email || null;
  if (visitorKey && customerEmail) {
    await identifyTrafficVisitor(visitorKey, {
      email: customerEmail,
      name: checkoutSession.customer_details?.name || null,
    }).catch(() => {});
  }

  await getQueue(QUEUE_NAMES.STRIPE_FULFILLMENT).add("order.fulfill", {
    orderId,
  });
}

export async function handleStripeRefund(paymentIntentId, payload) {
  if (!paymentIntentId) {
    return;
  }

  const order = await prisma.order.findFirst({
    where: { stripePaymentIntentId: paymentIntentId },
  });

  if (!order) {
    return;
  }

  await prisma.$transaction([
    prisma.order.update({
      where: { id: order.id },
      data: {
        status: "REFUNDED",
      },
    }),
    prisma.payment.updateMany({
      where: { orderId: order.id },
      data: {
        status: "REFUNDED",
        payload,
      },
    }),
  ]);
}

// An exact match may be released after manual payment review. Orders with
// unavailable originals stay in the paid queue for a prepared delivery.
async function sourceIsPresent(item) {
  const file = item.datasetVersion?.sourceFile;
  if (file?.kind !== "DATASET_SOURCE" || !(file.sizeBytes > 0)) return false;
  const info = await stat(resolveAbsoluteStoragePath(file.storagePath)).catch(() => null);
  return info?.isFile() && info.size === Number(file.sizeBytes);
}

export async function fulfillMatchingOrder(orderId, actorUserId) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    select: { status: true, items: { include: { datasetVersion: { include: { sourceFile: true } } } } },
  });
  if (order?.status !== "PAID" || !order.items.length) return null;
  for (const item of order.items) {
    if (item.type !== "DATASET" || !hasMatchingSource(item)) return null;
    if (!await sourceIsPresent(item)) return null;
  }
  return fulfillPaidOrder(orderId, null, actorUserId);
}

export async function fulfillPaidOrder(orderId, delivery = null, automaticActor = null) {
  const result = await prisma.$transaction(async (tx) => {
    // Claim the paid row before issuing any grants. A competing worker waits
    // for this transaction, then sees FULFILLED or retries after a rollback.
    const claim = await tx.order.updateMany({
      where: { id: orderId, status: "PAID", fulfilledAt: null },
      data: { status: "FULFILLED", fulfilledAt: new Date() },
    });
    if (!claim.count) return null;
    const issued = await issueOrderGrants(tx, orderId, delivery);
    if (automaticActor) {
      await writeAuditLog({
        db: tx, actorUserId: automaticActor, action: "admin.order.fulfilled",
        entityType: "Order", entityId: orderId, metadata: { automatic: true },
      });
    }
    return issued;
  }, { timeout: 30000 });
  if (!result) return null;

  await queueOrderUpdate(orderId, "delivered").catch(() => console.error("Could not queue order update", orderId));
  return result.grants;
}

async function issueOrderGrants(tx, orderId, delivery) {
  const order = await tx.order.findUniqueOrThrow({
    where: { id: orderId },
    include: {
      user: true,
      manualPaymentSubmission: { select: { reviewStatus: true } },
      items: {
        include: {
          dataset: true,
          datasetVersion: {
            include: {
              sourceFile: true,
            },
          },
        },
      },
    },
  });

  const manual = order.manualPaymentSubmission;
  if (manual && manual.reviewStatus !== "VERIFIED") throw new Error("Verify payment before delivery.");
  const prepared = new Map();
  if (delivery) {
    const files = delivery.files || [{ itemId: order.items.length === 1 ? order.items[0].id : null, file: delivery.file, records: delivery.records }];
    if (!manual || !files.length || files.length > order.items.length) throw new Error("Check the files for this delivery.");
    for (const entry of files) {
      const item = order.items.find((candidate) => candidate.id === entry.itemId);
      if (!item || prepared.has(entry.itemId) || item.quantity !== entry.records || !entry.file?.size) {
        throw new Error("The file must be confirmed for this order quantity.");
      }
      prepared.set(item.id, entry.file);
    }
  }
  const missingSourceItems = order.items.filter((item) =>
    item.type === "DATASET" && !prepared.has(item.id) && !(manual ? hasMatchingSource(item) : hasFullSource(item.datasetVersion))
  );
  if (missingSourceItems.length > 0) {
    const titles = missingSourceItems.map((item) => item.title).join(", ");
    throw new Error(`Full source file required before fulfillment: ${titles}.`);
  }

  for (const item of order.items) {
    if (item.type === "DATASET" && !prepared.has(item.id) && !await sourceIsPresent(item)) {
      throw new Error(`The full file for ${item.title} is missing or has changed. Upload a prepared file before delivery.`);
    }
  }

  const grants = [];
  for (const item of order.items) {
    if (item.type === "CUSTOM_DATABASE") {
      if (item.metadata?.requestId) {
        await tx.customOrderRequest.updateMany({
          where: { id: item.metadata.requestId, status: "PAID" }, data: { status: "DELIVERED" },
        });
      }
      if (!prepared.has(item.id)) continue;
    }

    const existing = await tx.downloadGrant.findFirst({
      where: {
        orderItemId: item.id,
        userId: order.userId || null,
        guestEmail: null,
        revokedAt: null,
      },
    });

    if (existing) {
      grants.push(existing);
      continue;
    }

    const deliveryFile = prepared.has(item.id) ? await createStoredFileRecord({
      db: tx, bucket: "exports", kind: "DELIVERY_EXPORT",
      createdById: delivery.actorUserId, file: prepared.get(item.id),
    }) : item.datasetVersion.sourceFile;
    const { grant } = await createDownloadGrant({
      db: tx,
      userId: order.userId || null,
      guestEmail: null,
      orderItemId: item.id,
      storedFileId: deliveryFile.id,
    });
    grants.push(grant);
  }

  return { order, grants };
}

export async function getOrdersForUser(userId) {
  return prisma.order.findMany({
    where: { userId },
    include: {
      manualPaymentSubmission: { select: { reviewStatus: true } },
      items: {
        include: {
          dataset: true,
        },
      },
      payments: true,
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function getDownloadsForUser(userId) {
  return prisma.downloadGrant.findMany({
    where: { userId, revokedAt: null, expiresAt: { gt: new Date() },
      downloadCount: { lt: prisma.downloadGrant.fields.maxDownloads },
      orderItem: { order: { status: "FULFILLED" } },
    },
    include: {
      storedFile: true,
      orderItem: {
        include: {
          dataset: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });
}

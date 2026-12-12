import prisma from "../prisma.mjs";
import { supportsEthereumLookup } from "./detection.mjs";
import { parseCart } from "../../lib/cart.js";
import { priceCart } from "../orders/cart.mjs";
import { checkoutQuote } from "../orders/quotes.mjs";
import { isOrderId } from "../orders/guest-access.mjs";
import { fulfillMatchingOrder } from "../orders/service.mjs";
import { queueOrderUpdate } from "../email.mjs";
import { writeAuditLog } from "../audit.mjs";
import { isServerFile, readUpload, storeUpload } from "../files/service.mjs";
import { createSha256 } from "../storage/local-storage.mjs";
import { identifyTrafficVisitorFromRequest } from "../traffic/service.mjs";

const DEFAULT_CURRENCY = "USD";
const METHOD_CODE_RE = /[^A-Z0-9_]/g;
const NOT_READY_ERROR = "Crypto payment database is not ready. Run Prisma migration and restart the app.";

export function cryptoPaymentModelsReady() {
  return Boolean(
    prisma.cryptoPaymentMethod?.findMany &&
    prisma.manualPaymentSubmission?.create
  );
}

function assertCryptoPaymentModelsReady() {
  if (!cryptoPaymentModelsReady()) {
    throw new Error(NOT_READY_ERROR);
  }
}

function normalizeCode(value) {
  return String(value || "")
    .trim()
    .toUpperCase()
    .replace(/\s+/g, "_")
    .replace(METHOD_CODE_RE, "")
    .slice(0, 40);
}

function serializeMoney(value) {
  return value == null ? null : Number(value);
}

function serializeFile(file) {
  if (!file) return null;
  return {
    id: file.id,
    name: file.originalName,
    mimeType: file.mimeType,
    sizeBytes: file.sizeBytes,
  };
}

function addressFingerprint(value = "") {
  const address = String(value || "").trim();
  if (!address) return "";
  if (address.length <= 14) return address;
  return `${address.slice(0, 8)}...${address.slice(-8)}`;
}

function isGeneratedQrRoute(value = "", methodId = "") {
  const url = String(value || "").trim().split(/[?#]/)[0];
  if (!url || !methodId) return false;
  return (
    url === `/api/admin/payment-methods/${methodId}/qr` ||
    url === `/api/payments/crypto-methods/${methodId}/qr`
  );
}

export function buildCryptoQrPayload(method) {
  const address = String(method?.walletAddress || "").trim();
  return address;
}

export function serializeCryptoPaymentMethod(method, { publicOnly = false } = {}) {
  const version = String(method.updatedAt.getTime());
  const qrRoute = publicOnly
    ? `/api/payments/crypto-methods/${method.id}/qr?v=${version}`
    : `/api/admin/payment-methods/${method.id}/qr`;
  const hasStaticQrImage = Boolean(method.qrImageUrl && !isGeneratedQrRoute(method.qrImageUrl, method.id));
  const qrImageUrl = method.qrFileId
    ? qrRoute
    : hasStaticQrImage ? method.qrImageUrl : qrRoute;

  return {
    id: method.id,
    code: method.code,
    label: method.label,
    coin: method.coin,
    network: method.network,
    qrImageUrl,
    generatedQr: !method.qrFileId && !hasStaticQrImage,
    ...(publicOnly
      ? { addressHidden: true, version }
      : {
          walletAddress: method.walletAddress,
          addressFingerprint: addressFingerprint(method.walletAddress),
        }),
    instructions: method.instructions || "",
    sortOrder: method.sortOrder,
    isEnabled: method.isEnabled,
    createdAt: publicOnly ? undefined : method.createdAt?.toISOString(),
    updatedAt: publicOnly ? undefined : method.updatedAt?.toISOString(),
    qrFile: publicOnly ? undefined : serializeFile(method.qrFile),
  };
}

export function serializeManualPaymentSubmission(submission) {
  if (!submission) return null;

  return {
    id: submission.id,
    reviewStatus: submission.reviewStatus,
    lookupEligible: supportsEthereumLookup(submission),
    contactName: submission.contactName,
    contactEmail: submission.contactEmail,
    company: submission.company || "",
    orderKind: submission.orderKind,
    requirements: submission.requirements,
    targetRegion: submission.targetRegion || "",
    targetIndustry: submission.targetIndustry || "",
    desiredFormat: submission.desiredFormat || "",
    extraNotes: submission.extraNotes || "",
    transactionHash: submission.transactionHash || "",
    coin: submission.coin,
    network: submission.network,
    walletAddress: submission.walletAddress,
    amount: serializeMoney(submission.amount),
    currency: submission.currency,
    adminNote: submission.adminNote || "",
    reviewedAt: submission.reviewedAt?.toISOString() || null,
    reviewedBy: submission.reviewedBy
      ? {
          id: submission.reviewedBy.id,
          name: submission.reviewedBy.name,
          email: submission.reviewedBy.email,
        }
      : null,
    proofFile: submission.proofFile
      ? {
          ...serializeFile(submission.proofFile),
          viewUrl: `/api/admin/files/${submission.proofFile.id}`,
        }
      : null,
    createdAt: submission.createdAt.toISOString(),
    updatedAt: submission.updatedAt.toISOString(),
  };
}

export async function listEnabledCryptoPaymentMethods() {
  if (!cryptoPaymentModelsReady()) {
    return [];
  }

  const methods = await prisma.cryptoPaymentMethod.findMany({
    where: { isEnabled: true },
    include: { qrFile: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });

  return methods.map((method) => serializeCryptoPaymentMethod(method, { publicOnly: true }));
}

export async function paymentInstructions() {
  const methods = await listEnabledCryptoPaymentMethods();
  return { methods, expiresAt: Date.now() + 30 * 60 * 1000 };
}

export async function listAdminCryptoPaymentMethods() {
  if (!cryptoPaymentModelsReady()) {
    return [];
  }

  const methods = await prisma.cryptoPaymentMethod.findMany({
    include: { qrFile: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });

  return methods.map((method) => serializeCryptoPaymentMethod(method));
}

export async function upsertCryptoPaymentMethod({
  methodId = null,
  payload,
  qrFile = null,
  actorUserId,
}) {
  assertCryptoPaymentModelsReady();

  const baseCode = normalizeCode(payload.code || `${payload.coin}_${payload.network}`);
  if (!baseCode) {
    throw new Error("Payment method code is required.");
  }
  let code = baseCode;

  if (!methodId) {
    const existingCodes = await prisma.cryptoPaymentMethod.findMany({
      where: {
        OR: [
          { code: baseCode },
          { code: { startsWith: `${baseCode}_` } },
        ],
      },
      select: { code: true },
    });
    const usedCodes = new Set(existingCodes.map((method) => method.code));
    if (usedCodes.has(code)) {
      let suffix = usedCodes.size + 1;
      while (usedCodes.has(`${baseCode}_${suffix}`)) suffix += 1;
      code = `${baseCode}_${suffix}`;
    }
  }

  const submittedQrImageUrl = String(payload.qrImageUrl || "").trim();
  const data = {
    code,
    label: String(payload.label || "").trim(),
    coin: String(payload.coin || "").trim().toUpperCase(),
    network: String(payload.network || "").trim().toUpperCase(),
    walletAddress: String(payload.walletAddress || "").trim(),
    qrImageUrl: isGeneratedQrRoute(submittedQrImageUrl, methodId) ? null : submittedQrImageUrl || null,
    instructions: String(payload.instructions || "").trim() || null,
    sortOrder: Number.isFinite(Number(payload.sortOrder)) ? Number(payload.sortOrder) : 0,
    isEnabled: payload.isEnabled === true || payload.isEnabled === "true" || payload.isEnabled === "on",
  };

  if (!data.label || !data.coin || !data.network || !data.walletAddress) {
    throw new Error("Label, coin, network, and wallet address are required.");
  }

  const replacement = isServerFile(qrFile) && qrFile.size > 0;
  const original = methodId && await prisma.cryptoPaymentMethod.findUnique({ where: { id: methodId } });
  if (methodId && (!original || (payload.updatedAt && original.updatedAt.toISOString() !== payload.updatedAt))) {
    throw new Error("This wallet changed. Refresh and review its settings before saving.");
  }
  if (!replacement && data.qrImageUrl && !/^(https:\/\/|\/(?![\\/]))/i.test(data.qrImageUrl)) {
    throw new Error("Use a secure HTTPS image URL or a local image path.");
  }
  if (original && !replacement && (original.qrFileId || (data.qrImageUrl && data.qrImageUrl === original.qrImageUrl)) &&
      (original.walletAddress !== data.walletAddress || original.coin !== data.coin || original.network !== data.network)) {
    throw new Error("Replace the old QR before changing the wallet address, coin or network.");
  }
  if (replacement) {
    const upload = await readUpload({ file: qrFile });
    if (!matchesImageType(upload)) throw new Error("Choose a valid PNG, JPG or WEBP QR image.");
    const storedQr = await storeUpload({
      upload,
      bucket: "payment-qrs",
      kind: "ATTACHMENT",
      createdById: actorUserId,
    });
    data.qrFileId = storedQr.id;
    data.qrImageUrl = null;
  }

  let method;
  try {
    method = methodId
      ? await prisma.cryptoPaymentMethod.update({
          where: { id: methodId, updatedAt: original.updatedAt },
          data,
          include: { qrFile: true },
        })
      : await prisma.cryptoPaymentMethod.create({
          data: {
            ...data,
            createdById: actorUserId,
          },
          include: { qrFile: true },
        });
  } catch (error) {
    if (error?.code === "P2025") throw new Error("This wallet changed. Refresh and review its settings before saving.");
    if (error?.code === "P2002" && Array.isArray(error.meta?.target) && error.meta.target.includes("code")) {
      throw new Error("That internal method code already exists. Change the code or click New before creating another wallet.");
    }
    throw error;
  }

  await writeAuditLog({
    actorUserId,
    action: methodId ? "admin.crypto_method.updated" : "admin.crypto_method.created",
    entityType: "CryptoPaymentMethod",
    entityId: method.id,
    metadata: {
      code: method.code,
      coin: method.coin,
      network: method.network,
      isEnabled: method.isEnabled,
    },
  });

  return serializeCryptoPaymentMethod(method);
}

async function resolveManualOrderItems(db, {
  userId, quoteId, cart, orderKind, slug, records, amount, requirements, targetRegion, targetIndustry, desiredFormat,
}) {
  if (orderKind === "CUSTOM_DATABASE") {
    const quote = quoteId ? await checkoutQuote(quoteId, userId, db) : null;
    if (quoteId && (!quote || quote.orderId)) throw new CheckoutConflict("This quote is unavailable, expired or already in checkout. Check your account before sending a payment.");
    const customAmount = quote ? quote.amount : amount;
    if (!Number.isFinite(customAmount) || customAmount <= 0 || customAmount > 99999999.99 ||
        Number(customAmount.toFixed(2)) !== customAmount) {
      throw new Error("Custom orders require a valid payment amount.");
    }

    return {
      currency: quote?.currency || DEFAULT_CURRENCY,
      amount: customAmount,
      items: [{
        type: "CUSTOM_DATABASE",
        title: quote?.summary || ["Custom database request", targetRegion, targetIndustry].filter(Boolean).join(" / "),
        description: requirements,
        quantity: 1,
        unitAmount: customAmount,
        totalAmount: customAmount,
        metadata: {
          ...(quote && { quoteId: quote.id, requestId: quote.customOrderRequest.id }),
          targetRegion: targetRegion || null, targetIndustry: targetIndustry || null, desiredFormat: desiredFormat || null,
        },
      }],
    };
  }

  const priced = await priceCart(cart || [{ slug, records }], { db, allowDefault: !cart });
  if (!priced?.orderItems) {
    if (cart) throw new CheckoutConflict("A dataset or quantity in your cart is unavailable. Check your cart before paying.");
    if (!priced?.lines[0]?.options?.length) throw new Error("Dataset is not available for purchase.");
    throw new Error("A valid record quantity is required.");
  }
  return { currency: priced.currency, amount: priced.total, items: priced.orderItems };
}

export class CheckoutConflict extends Error {}

const receiptFields = {
  id: true, orderId: true, paymentId: true, reviewStatus: true,
  coin: true, network: true, amount: true, currency: true,
};

function checkoutReceipt(submission) {
  const { orderId, paymentId, ...details } = submission;
  return { orderId, paymentId, submission: { ...details, amount: Number(details.amount) } };
}

async function previousCheckout(db, { checkoutKeyHash, checkoutRequestHash, userId, key }) {
  const order = await db.order.findUnique({
    where: { checkoutKeyHash },
    select: {
      userId: true, checkoutRequestHash: true,
      manualPaymentSubmission: { select: receiptFields },
    },
  });
  if (!order) return null;
  // A legacy client without a random key can never recover guest access by replaying a file.
  if (!key || order.userId !== userId || order.checkoutRequestHash !== checkoutRequestHash || !order.manualPaymentSubmission) {
    throw new CheckoutConflict("This checkout was already submitted. Retry with the original details or contact support before paying again.");
  }
  return checkoutReceipt(order.manualPaymentSubmission);
}

function matchesImageType({ buffer, mimeType }) {
  if (mimeType === "image/png") return buffer.subarray(0, 8).toString("hex") === "89504e470d0a1a0a";
  if (mimeType === "image/jpeg") return buffer.subarray(0, 3).toString("hex") === "ffd8ff";
  return mimeType === "image/webp" && buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WEBP";
}

export async function createManualCryptoOrder({
  request,
  userId = null,
  formData,
}) {
  assertCryptoPaymentModelsReady();

  const orderKind = String(formData.get("orderKind") || "DATASET").trim().toUpperCase() === "CUSTOM_DATABASE"
    ? "CUSTOM_DATABASE"
    : "DATASET";
  const cart = formData.has("cart") ? parseCart(formData.get("cart")) : null;
  const quoteId = String(formData.get("quoteId") || "").trim();
  if ((formData.has("cart") && (!cart || orderKind !== "DATASET" || formData.has("slug") || formData.has("records") ||
      !formData.has("amount") || !formData.has("currency"))) ||
      (String(formData.get("orderKind")).toUpperCase() === "CART" && !cart)) {
    throw new CheckoutConflict("Check the datasets and quantities in your cart before paying.");
  }
  if (quoteId && (orderKind !== "CUSTOM_DATABASE" || !isOrderId(quoteId) || !userId)) {
    throw new CheckoutConflict("Sign in to the account associated with this quote.");
  }
  if (quoteId && (!formData.has("amount") || !formData.has("currency"))) {
    throw new CheckoutConflict("Check your approved quote and confirm the total before paying.");
  }
  const contactName = String(formData.get("contactName") || "").trim();
  const contactEmail = String(formData.get("contactEmail") || "").trim().toLowerCase();
  const company = String(formData.get("company") || "").trim();
  const requirements = String(formData.get("requirements") || "").trim();
  const targetRegion = String(formData.get("targetRegion") || "").trim();
  const targetIndustry = String(formData.get("targetIndustry") || "").trim();
  const desiredFormat = String(formData.get("desiredFormat") || "").trim();
  const extraNotes = String(formData.get("extraNotes") || "").trim();
  const transactionHash = String(formData.get("transactionHash") || "").trim();
  const cryptoMethodId = String(formData.get("cryptoMethodId") || "").trim();
  const methodVersion = String(formData.get("methodVersion") || "").trim();
  const slug = String(formData.get("slug") || "").trim();
  const records = Number(formData.get("records") || 0);
  const amount = Number(formData.get("amount") || 0);
  const currency = String(formData.get("currency") || "").trim().toUpperCase();
  const key = request.headers.get("Idempotency-Key")?.toLowerCase();
  const proofFile = formData.get("proofFile");

  if (contactName.length < 2) throw new Error("Name is required.");
  if (!/^\S+@\S+\.\S+$/.test(contactEmail)) throw new Error("Valid email is required.");
  if (requirements.length < 10) throw new Error("Database requirements must be at least 10 characters.");
  if (!/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(cryptoMethodId)) throw new Error("Select a crypto payment method.");
  if (key != null && !/^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/.test(key)) {
    throw new Error("Invalid checkout key.");
  }
  if (orderKind === "DATASET" && formData.has("records") && (!Number.isSafeInteger(records) || records <= 0)) {
    throw new Error("A valid record quantity is required.");
  }

  const upload = await readUpload({ file: proofFile });
  if (!matchesImageType(upload)) throw new Error("Choose a valid PNG, JPG, or WEBP screenshot.");
  const checkoutRequestHash = createSha256(JSON.stringify({
    userId, orderKind, cryptoMethodId, slug, records, amount, currency, contactName, contactEmail,
    company, requirements, targetRegion, targetIndustry, desiredFormat, extraNotes, transactionHash,
    ...(cart && { cart }), ...(quoteId && { quoteId }),
    proof: createSha256(upload.buffer),
  }));
  const checkoutKeyHash = createSha256(key ? `checkout:${key}` : `legacy:${checkoutRequestHash}`);
  const attempt = { checkoutKeyHash, checkoutRequestHash, userId, key };

  // Recover a committed order even if the method or listing has since changed.
  const existing = await previousCheckout(prisma, attempt);
  if (existing) return existing;

  const method = await prisma.cryptoPaymentMethod.findFirst({
    where: {
      id: cryptoMethodId,
      isEnabled: true,
    },
  });
  if (!method) {
    throw new Error("Selected crypto payment method is unavailable.");
  }
  if (methodVersion && methodVersion !== String(method.updatedAt.getTime())) {
    throw new CheckoutConflict("This payment method changed. If you already paid, contact support before sending any more funds. Otherwise refresh checkout.");
  }

  const result = await prisma.$transaction(async (tx) => {
    if (quoteId) {
      // Match the request-first lock order used by quote approval and edits.
      await tx.$queryRaw`SELECT id FROM "CustomOrderRequest" WHERE id = (SELECT "requestId" FROM "Quote" WHERE id = ${quoteId}::uuid) FOR UPDATE`;
      await tx.$queryRaw`SELECT id FROM "Quote" WHERE id = ${quoteId}::uuid FOR UPDATE`;
      const prior = await previousCheckout(tx, attempt);
      if (prior) return { receipt: prior, created: false };
    }
    const itemPayload = await resolveManualOrderItems(tx, {
      userId, quoteId, cart, orderKind, slug, records, amount, requirements, targetRegion, targetIndustry, desiredFormat,
    });
    if ((formData.has("amount") && amount !== itemPayload.amount) || (formData.has("currency") && currency !== itemPayload.currency)) {
      throw new CheckoutConflict("The checkout total changed. If you already paid, contact support before sending any more funds. Otherwise refresh checkout.");
    }

    // PostgreSQL waits for a concurrent insert of the same key. Only the
    // winning transaction can write a proof file or create a payment.
    const [order] = await tx.order.createManyAndReturn({
      skipDuplicates: true,
      select: { id: true },
      data: {
        checkoutKeyHash,
        checkoutRequestHash,
        userId,
        status: "PENDING_PAYMENT",
        currency: itemPayload.currency,
        subtotalAmount: itemPayload.amount,
        totalAmount: itemPayload.amount,
        note: `Manual crypto payment submitted by ${contactName} <${contactEmail}>`,
      },
    });
    if (!order) {
      const receipt = await previousCheckout(tx, attempt);
      if (!receipt) throw new Error("Could not recover checkout.");
      return { receipt, created: false };
    }
    await tx.orderItem.createMany({ data: itemPayload.items.map((item) => ({ orderId: order.id, ...item })) });

    const payment = await tx.payment.create({
      data: {
        orderId: order.id,
        userId,
        provider: "MANUAL",
        status: "PENDING",
        amount: itemPayload.amount,
        currency: itemPayload.currency,
        providerRef: transactionHash || null,
        payload: {
          cryptoMethodCode: method.code,
          coin: method.coin,
          network: method.network,
          walletAddress: method.walletAddress,
        },
      },
    });

    const storedProof = await storeUpload({
      db: tx, upload, bucket: "payment-proofs", createdById: userId,
    });
    const submission = await tx.manualPaymentSubmission.create({
      data: {
        orderId: order.id,
        paymentId: payment.id,
        userId,
        cryptoMethodId: method.id,
        proofFileId: storedProof.id,
        contactName,
        contactEmail,
        company: company || null,
        orderKind,
        requirements,
        targetRegion: targetRegion || null,
        targetIndustry: targetIndustry || null,
        desiredFormat: desiredFormat || null,
        extraNotes: extraNotes || null,
        transactionHash: transactionHash || null,
        coin: method.coin,
        network: method.network,
        walletAddress: method.walletAddress,
        amount: itemPayload.amount,
        currency: itemPayload.currency,
      },
      select: receiptFields,
    });

    await writeAuditLog({
      db: tx,
      actorUserId: userId,
      action: "manual_payment.submitted",
      entityType: "Order",
      entityId: order.id,
      metadata: {
        orderKind, paymentId: payment.id, coin: method.coin, network: method.network, amount: itemPayload.amount,
      },
    });
    return { receipt: checkoutReceipt(submission), created: true };
  }, { timeout: 15000 });
  if (!result.created) return result.receipt;

  await queueOrderUpdate(result.receipt.orderId, "received").catch(() => console.error("Could not queue order update", result.receipt.orderId));
  await identifyTrafficVisitorFromRequest(request, {
    userId,
    name: contactName,
    email: contactEmail,
    company,
  }).catch(() => {});

  return result.receipt;
}

export class ManualPaymentReviewConflict extends Error {}

export async function reviewManualPayment({
  orderId,
  action,
  adminNote = "",
  actorUserId,
}) {
  assertCryptoPaymentModelsReady();

  const isVerify = action === "verify";
  const reviewStatus = isVerify ? "VERIFIED" : "REJECTED";
  const now = new Date();
  const { submission, changed } = await prisma.$transaction(async (tx) => {
    const claimed = await tx.manualPaymentSubmission.updateMany({
      where: { orderId, reviewStatus: "PENDING" },
      data: {
        reviewStatus,
        adminNote: adminNote.trim() || null,
        reviewedById: actorUserId,
        reviewedAt: now,
      },
    });

    const submission = await tx.manualPaymentSubmission.findUnique({
      where: { orderId },
      include: { proofFile: true, reviewedBy: true },
    });
    if (!submission) throw new Error("Manual payment submission not found.");

    if (claimed.count === 0) {
      if (submission.reviewStatus === reviewStatus) return { submission, changed: false };
      throw new ManualPaymentReviewConflict("This payment proof has already been reviewed.");
    }

    const order = await tx.order.updateMany({
      where: { id: submission.orderId, status: "PENDING_PAYMENT" },
      data: {
        status: isVerify ? "PAID" : "CANCELLED",
        ...(isVerify ? { paidAt: now } : {}),
        ...(adminNote.trim() ? { note: adminNote.trim() } : {}),
      },
    });
    if (order.count === 0) throw new ManualPaymentReviewConflict("This order is no longer awaiting payment review.");

    if (isVerify && submission.orderKind === "CUSTOM_DATABASE") {
      const item = await tx.orderItem.findFirst({ where: { orderId }, select: { metadata: true } });
      const quoteId = item?.metadata?.quoteId;
      if (quoteId) {
        await tx.$queryRaw`SELECT id FROM "CustomOrderRequest" WHERE id = ${item.metadata.requestId}::uuid FOR UPDATE`;
        const quote = await tx.quote.update({ where: { id: quoteId }, data: { status: "PAID" } });
        await tx.customOrderRequest.update({ where: { id: quote.requestId }, data: { status: "PAID" } });
      }
    }
    await tx.payment.update({
      where: { id: submission.paymentId },
      data: {
        status: isVerify ? "PAID" : "FAILED",
        ...(isVerify ? { paidAt: now } : {}),
      },
    });
    await writeAuditLog({
      db: tx,
      actorUserId,
      action: isVerify ? "admin.manual_payment.verified" : "admin.manual_payment.rejected",
      entityType: "Order",
      entityId: orderId,
      metadata: {
        submissionId: submission.id,
        adminNote: adminNote.trim() || null,
      },
    });
    return { submission, changed: true };
  });

  if (changed) {
    await queueOrderUpdate(orderId, isVerify ? "verified" : "rejected").catch(() => console.error("Could not queue order update", orderId));
    if (isVerify && submission.orderKind === "DATASET") {
      await fulfillMatchingOrder(orderId, actorUserId).catch(() => console.error("Automatic fulfillment unavailable. Check order", orderId));
    }
  }
  return serializeManualPaymentSubmission(submission);
}

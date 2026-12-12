import { hasFullSource, hasMatchingSource } from "../catalog/delivery.mjs";
import prisma from "../prisma.mjs";
import { writeAuditLog } from "../audit.mjs";
import { ADMIN_ROLES } from "../auth/roles.mjs";
import { fulfillPaidOrder } from "../orders/service.mjs";
import { cryptoPaymentModelsReady, serializeManualPaymentSubmission } from "../payments/crypto.mjs";

const MANAGEABLE_ORDER_STATUSES = [
  "DRAFT",
  "PENDING_PAYMENT",
  "PAID",
  "PROCESSING",
  "FULFILLED",
  "REFUNDED",
  "CANCELLED",
];

const CUSTOM_ORDER_STATUSES = [
  "NEW",
  "QUALIFIED",
  "QUOTED",
  "APPROVED",
  "PAID",
  "DELIVERED",
  "CLOSED",
];

function serializeMoney(value) {
  return value == null ? null : Number(value);
}

function serializeUserLite(user) {
  if (!user) {
    return null;
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    company: user.company,
  };
}

function serializeDatasetLite(dataset) {
  return {
    id: dataset.id,
    slug: dataset.slug,
    title: dataset.title,
    status: dataset.status,
    updatedAt: dataset.updatedAt.toISOString(),
    publishedAt: dataset.publishedAt?.toISOString() || null,
    previewStatus: dataset.currentVersion?.previewStatus || null,
    version: dataset.currentVersion?.version || null,
    priceAmount: serializeMoney(dataset.prices?.[0]?.amount),
    currency: dataset.prices?.[0]?.currency || "USD",
  };
}

function adminOrderInclude({ latestPaymentOnly = false } = {}) {
  const include = {
    user: true,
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
    payments: latestPaymentOnly
      ? {
          orderBy: { createdAt: "desc" },
          take: 1,
        }
      : {
          orderBy: { createdAt: "desc" },
        },
  };

  if (cryptoPaymentModelsReady()) {
    include.manualPaymentSubmission = {
      include: {
        proofFile: true,
        reviewedBy: true,
      },
    };
  }

  return include;
}

function serializeOrder(order) {
  const latestPayment = order.payments?.[0] || null;
  const items = (order.items || []).map((item) => ({
    id: item.id,
    type: item.type || "DATASET",
    title: item.title,
    description: item.description || "",
    quantity: item.quantity,
    unitAmount: serializeMoney(item.unitAmount),
    totalAmount: serializeMoney(item.totalAmount),
    datasetSlug: item.dataset?.slug || null,
    sourceReady: item.type !== "DATASET" || (order.manualPaymentSubmission ? hasMatchingSource(item) : hasFullSource(item.datasetVersion)),
    metadata: item.metadata || null,
  }));

  return {
    id: order.id,
    status: order.status,
    currency: order.currency,
    subtotalAmount: serializeMoney(order.subtotalAmount),
    totalAmount: serializeMoney(order.totalAmount),
    note: order.note || "",
    createdAt: order.createdAt.toISOString(),
    updatedAt: order.updatedAt.toISOString(),
    paidAt: order.paidAt?.toISOString() || null,
    fulfilledAt: order.fulfilledAt?.toISOString() || null,
    customer: serializeUserLite(order.user),
    paymentStatus: latestPayment?.status || null,
    paymentProvider: latestPayment?.provider || null,
    providerRef: latestPayment?.providerRef || null,
    manualPayment: serializeManualPaymentSubmission(order.manualPaymentSubmission),
    fulfillmentReady: items.every((item) => item.sourceReady),
    items,
  };
}

function serializeCustomOrder(request) {
  return {
    id: request.id,
    status: request.status,
    contactName: request.contactName,
    contactEmail: request.contactEmail,
    company: request.company || "",
    brief: request.brief,
    desiredFormat: request.desiredFormat || "",
    budget: serializeMoney(request.budget),
    currency: request.currency || "USD",
    createdAt: request.createdAt.toISOString(),
    updatedAt: request.updatedAt.toISOString(),
    targetRegions: Array.isArray(request.targetRegions) ? request.targetRegions : [],
    targetIndustries: Array.isArray(request.targetIndustries) ? request.targetIndustries : [],
    customer: serializeUserLite(request.user),
    assignedTo: serializeUserLite(request.assignedTo),
    quoteCount: request.quotes?.length || 0,
  };
}

function serializeAuditLog(log) {
  return {
    id: log.id,
    action: log.action,
    entityType: log.entityType,
    entityId: log.entityId,
    createdAt: log.createdAt.toISOString(),
    actor: serializeUserLite(log.actor),
  };
}

function buildDateWindow(days = 14) {
  const start = new Date();
  start.setUTCHours(0, 0, 0, 0);
  start.setUTCDate(start.getUTCDate() - (days - 1));

  return Array.from({ length: days }, (_, index) => {
    const date = new Date(start);
    date.setUTCDate(start.getUTCDate() + index);
    return {
      date,
      key: date.toISOString().slice(0, 10),
      label: new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        timeZone: "UTC",
      }).format(date),
    };
  });
}

function countByDay(records, field) {
  return records.reduce((counts, record) => {
    const value = record[field];
    if (!value) return counts;
    const key = new Date(value).toISOString().slice(0, 10);
    counts[key] = (counts[key] || 0) + 1;
    return counts;
  }, {});
}

function buildActivitySeries({ orders, customOrders, datasets, auditLogs }) {
  const window = buildDateWindow(14);
  const orderCounts = countByDay(orders, "createdAt");
  const customCounts = countByDay(customOrders, "createdAt");
  const datasetCounts = countByDay(datasets, "updatedAt");
  const auditCounts = countByDay(auditLogs, "createdAt");

  return window.map((item) => ({
    date: item.key,
    label: item.label,
    orders: orderCounts[item.key] || 0,
    requests: customCounts[item.key] || 0,
    datasets: datasetCounts[item.key] || 0,
    activity: auditCounts[item.key] || 0,
  }));
}

function mapBreakdown(rows, key = "status") {
  return rows.map((row) => ({
    name: row[key] || "UNKNOWN",
    value: row._count?._all || 0,
  }));
}

export async function getAdminDashboardData() {
  const activityWindow = buildDateWindow(14);
  const activityStart = activityWindow[0].date;
  const [
    datasetCount,
    publishedDatasetCount,
    previewQueueCount,
    userCount,
    orderCount,
    paidRevenue,
    activeGrantCount,
    openCustomOrderCount,
    pendingManualPaymentCount,
    recentDatasets,
    recentOrders,
    recentCustomOrders,
    recentUsers,
    recentAuditLogs,
    activityOrders,
    activityCustomOrders,
    activityDatasets,
    activityAuditLogs,
    orderStatusBreakdown,
    customOrderStatusBreakdown,
    datasetStatusBreakdown,
    previewStatusBreakdown,
  ] = await Promise.all([
    prisma.dataset.count(),
    prisma.dataset.count({ where: { status: "PUBLISHED" } }),
    prisma.datasetVersion.count({
      where: {
        previewStatus: {
          in: ["PENDING", "FAILED"],
        },
      },
    }),
    prisma.user.count(),
    prisma.order.count(),
    prisma.order.aggregate({
      where: {
        status: {
          in: ["PAID", "FULFILLED"],
        },
      },
      _sum: {
        totalAmount: true,
      },
    }),
    prisma.downloadGrant.count({
      where: {
        revokedAt: null,
      },
    }),
    prisma.customOrderRequest.count({
      where: {
        status: {
          in: ["NEW", "QUALIFIED", "QUOTED", "APPROVED", "PAID"],
        },
      },
    }),
    cryptoPaymentModelsReady()
      ? prisma.manualPaymentSubmission.count({
          where: {
            reviewStatus: "PENDING",
            order: { status: "PENDING_PAYMENT" },
          },
        })
      : Promise.resolve(0),
    prisma.dataset.findMany({
      include: {
        prices: {
          where: { isActive: true },
          take: 1,
          orderBy: { createdAt: "desc" },
        },
        currentVersion: true,
      },
      orderBy: { updatedAt: "desc" },
      take: 5,
    }),
    prisma.order.findMany({
      include: adminOrderInclude({ latestPaymentOnly: true }),
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.customOrderRequest.findMany({
      include: {
        user: true,
        assignedTo: true,
        quotes: true,
      },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.user.findMany({
      include: {
        roleAssignments: true,
      },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.auditLog.findMany({
      include: {
        actor: true,
      },
      orderBy: { createdAt: "desc" },
      take: 8,
    }),
    prisma.order.findMany({
      select: { createdAt: true },
      where: { createdAt: { gte: activityStart } },
    }),
    prisma.customOrderRequest.findMany({
      select: { createdAt: true },
      where: { createdAt: { gte: activityStart } },
    }),
    prisma.dataset.findMany({
      select: { updatedAt: true },
      where: { updatedAt: { gte: activityStart } },
    }),
    prisma.auditLog.findMany({
      select: { createdAt: true },
      where: { createdAt: { gte: activityStart } },
    }),
    prisma.order.groupBy({
      by: ["status"],
      _count: { _all: true },
    }),
    prisma.customOrderRequest.groupBy({
      by: ["status"],
      _count: { _all: true },
    }),
    prisma.dataset.groupBy({
      by: ["status"],
      _count: { _all: true },
    }),
    prisma.datasetVersion.groupBy({
      by: ["previewStatus"],
      _count: { _all: true },
    }),
  ]);

  return {
    metrics: {
      datasetCount,
      publishedDatasetCount,
      previewQueueCount,
      userCount,
      orderCount,
      revenueTotal: serializeMoney(paidRevenue._sum.totalAmount) || 0,
      activeGrantCount,
      openCustomOrderCount,
      pendingManualPaymentCount,
    },
    recentDatasets: recentDatasets.map(serializeDatasetLite),
    recentOrders: recentOrders.map(serializeOrder),
    recentCustomOrders: recentCustomOrders.map(serializeCustomOrder),
    recentUsers: recentUsers.map((user) => ({
      id: user.id,
      name: user.name,
      email: user.email,
      company: user.company,
      createdAt: user.createdAt.toISOString(),
      roles: user.roleAssignments.map((assignment) => assignment.role),
    })),
    recentAuditLogs: recentAuditLogs.map(serializeAuditLog),
    analytics: {
      activitySeries: buildActivitySeries({
        orders: activityOrders,
        customOrders: activityCustomOrders,
        datasets: activityDatasets,
        auditLogs: activityAuditLogs,
      }),
      breakdowns: {
        orders: mapBreakdown(orderStatusBreakdown),
        customOrders: mapBreakdown(customOrderStatusBreakdown),
        datasets: mapBreakdown(datasetStatusBreakdown),
        previews: mapBreakdown(previewStatusBreakdown, "previewStatus"),
      },
    },
  };
}

export async function listAdminOrders() {
  const orders = await prisma.order.findMany({
    include: adminOrderInclude(),
    orderBy: { createdAt: "desc" },
  });

  return orders.map(serializeOrder);
}

export async function getAdminOrderById(orderId) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: adminOrderInclude(),
  });

  return order ? serializeOrder(order) : null;
}

export async function listAdminCustomOrders() {
  const requests = await prisma.customOrderRequest.findMany({
    include: {
      user: true,
      assignedTo: true,
      quotes: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return requests.map(serializeCustomOrder);
}

export async function listAdminAssignees() {
  const users = await prisma.user.findMany({
    where: {
      roleAssignments: {
        some: {
          role: {
            in: ADMIN_ROLES,
          },
        },
      },
    },
    include: {
      roleAssignments: true,
    },
    orderBy: { createdAt: "asc" },
  });

  return users.map((user) => ({
    id: user.id,
    name: user.name || user.email,
    email: user.email,
    roles: user.roleAssignments.map((assignment) => assignment.role),
  }));
}

export class AdminOrderConflict extends Error {}

export async function updateAdminOrder({
  orderId,
  status,
  expectedStatus,
  note,
  actorUserId,
}) {
  if (!MANAGEABLE_ORDER_STATUSES.includes(status)) {
    throw new Error("Unsupported order status.");
  }

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    select: {
      status: true, fulfilledAt: true, paidAt: true,
      manualPaymentSubmission: { select: { reviewStatus: true } },
    },
  });

  if (!order) {
    throw new Error("Order not found.");
  }

  const stale = "This order changed. Refresh the orders page before saving.";
  if (expectedStatus && expectedStatus !== order.status) throw new AdminOrderConflict(stale);
  const changing = status !== order.status;
  if (changing && status === "FULFILLED") throw new AdminOrderConflict("Use Fulfill to deliver a paid order.");
  if (changing && (order.status === "FULFILLED" || order.fulfilledAt) && status !== "REFUNDED") {
    throw new AdminOrderConflict(stale);
  }
  if (changing && ["PAID", "PROCESSING", "REFUNDED"].includes(status) &&
      order.manualPaymentSubmission && order.manualPaymentSubmission.reviewStatus !== "VERIFIED") {
    throw new AdminOrderConflict("Verify the payment proof before marking a payment, processing delivery or recording a refund.");
  }

  const markPaid = changing && status === "PAID";
  const paidAt = order.paidAt || new Date();
  const nextNote = String(note || "").trim() || null;
  await prisma.$transaction(async (tx) => {
    const updated = await tx.order.updateMany({
      where: { id: orderId, status: order.status },
      data: { status, note: nextNote, ...(markPaid ? { paidAt } : {}) },
    });
    if (!updated.count) throw new AdminOrderConflict(stale);

    if (markPaid) {
      await tx.payment.updateMany({ where: { orderId }, data: { status: "PAID", paidAt } });
    }
    await writeAuditLog({
      db: tx,
      actorUserId,
      action: "admin.order.updated",
      entityType: "Order",
      entityId: orderId,
      metadata: { status, note: nextNote },
    });
  });

  return getAdminOrderById(orderId);
}

export async function fulfillAdminOrder({
  orderId,
  delivery,
  actorUserId,
}) {
  const grants = await fulfillPaidOrder(orderId, delivery);

  const fulfilled = await prisma.order.findUnique({
    where: { id: orderId },
    include: adminOrderInclude(),
  });

  if (!fulfilled) throw new Error("Order not found.");
  if (fulfilled.status !== "FULFILLED") throw new Error("Only paid orders can be fulfilled.");
  if (grants !== null) {
    await writeAuditLog({
      actorUserId,
      action: "admin.order.fulfilled",
      entityType: "Order",
      entityId: orderId,
    });
  }

  return serializeOrder(fulfilled);
}

export async function deleteAdminOrder({
  orderId,
  actorUserId,
}) {
  const existing = await prisma.order.findUnique({
    where: { id: orderId },
    include: {
      user: true,
      items: true,
      payments: true,
    },
  });

  if (!existing) {
    throw new Error("Order not found.");
  }

  await prisma.order.delete({
    where: { id: orderId },
  });

  await writeAuditLog({
    actorUserId,
    action: "admin.order.deleted",
    entityType: "Order",
    entityId: orderId,
    metadata: {
      status: existing.status,
      totalAmount: serializeMoney(existing.totalAmount),
      currency: existing.currency,
      customerEmail: existing.user?.email || null,
      itemCount: existing.items.length,
      paymentCount: existing.payments.length,
    },
  });

  return { id: orderId };
}

export class CustomOrderConflict extends Error {}

export async function updateAdminCustomOrder({
  requestId,
  status,
  assignedToId,
  expectedVersion,
  actorUserId,
}) {
  if (!CUSTOM_ORDER_STATUSES.includes(status)) {
    throw new Error("Unsupported custom order status.");
  }

  if (assignedToId) {
    const assignee = await prisma.user.findUnique({
      where: { id: assignedToId },
      include: {
        roleAssignments: true,
      },
    });

    if (!assignee || !assignee.roleAssignments.some((assignment) => ADMIN_ROLES.includes(assignment.role))) {
      throw new Error("Assignee must be a staff user.");
    }
  }

  const updated = await prisma.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM "CustomOrderRequest" WHERE id = ${requestId}::uuid FOR UPDATE`;
    const current = await tx.customOrderRequest.findUnique({
      where: { id: requestId }, select: { status: true, updatedAt: true, _count: { select: { quotes: true } } },
    });
    if (!current) throw new CustomOrderConflict("Custom request not found.");
    if (expectedVersion && current.updatedAt.toISOString() !== expectedVersion) {
      throw new CustomOrderConflict("This request changed. Refresh before saving.");
    }
    if (current._count.quotes && current.status !== status) {
      if (["APPROVED", "PAID", "DELIVERED"].includes(current.status) ||
          !["NEW", "QUALIFIED", "CLOSED"].includes(status)) {
        throw new CustomOrderConflict("The customer’s quote and payment control this stage. Refresh and review the quote.");
      }
      await tx.quote.updateMany({ where: { requestId, status: "SENT" }, data: { status: "EXPIRED" } });
    }
    return tx.customOrderRequest.update({
      where: { id: requestId },
      data: { status, assignedToId: assignedToId || null },
      include: { user: true, assignedTo: true, quotes: true },
    });
  });

  await writeAuditLog({
    actorUserId,
    action: "admin.custom_order.updated",
    entityType: "CustomOrderRequest",
    entityId: requestId,
    metadata: {
      status,
      assignedToId: assignedToId || null,
    },
  });

  return serializeCustomOrder(updated);
}

export async function deleteAdminCustomOrder({
  requestId,
  actorUserId,
}) {
  const existing = await prisma.customOrderRequest.findUnique({
    where: { id: requestId },
    select: {
      id: true,
      contactName: true,
      contactEmail: true,
      status: true,
    },
  });

  if (!existing) {
    throw new Error("Custom request not found.");
  }

  const deleted = await prisma.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM "CustomOrderRequest" WHERE id = ${requestId}::uuid FOR UPDATE`;
    return tx.customOrderRequest.deleteMany({
      where: { id: requestId, quotes: { none: {} }, status: { notIn: ["PAID", "DELIVERED"] } },
    });
  });
  if (!deleted.count) throw new CustomOrderConflict("Requests with quotes or payments must stay in the order history.");

  await writeAuditLog({
    actorUserId,
    action: "admin.custom_order.deleted",
    entityType: "CustomOrderRequest",
    entityId: requestId,
    metadata: {
      contactName: existing.contactName,
      contactEmail: existing.contactEmail,
      status: existing.status,
    },
  });

  return { id: requestId };
}

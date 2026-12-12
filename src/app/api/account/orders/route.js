import { NextResponse } from "next/server";

import { requireApiUser } from "@/server/auth/api.mjs";
import { API_SCOPE } from "@/server/auth/roles.mjs";
import { getOrdersForUser } from "@/server/orders/service.mjs";

export async function GET(request) {
  const authResult = await requireApiUser(request, {
    scopes: [API_SCOPE.ORDERS_READ],
  });
  if (!authResult.ok) {
    return authResult.response;
  }

  const orders = await getOrdersForUser(authResult.user.id);
  const payload = orders.map((order) => ({
    id: order.id,
    status: order.status,
    reviewStatus: order.manualPaymentSubmission?.reviewStatus || null,
    currency: order.currency,
    subtotalAmount: Number(order.subtotalAmount),
    totalAmount: Number(order.totalAmount),
    createdAt: order.createdAt.toISOString(),
    paidAt: order.paidAt?.toISOString() || null,
    fulfilledAt: order.fulfilledAt?.toISOString() || null,
    items: order.items.map((item) => ({
      id: item.id,
      title: item.title,
      type: item.type,
      quantity: item.quantity,
      unitAmount: Number(item.unitAmount),
      totalAmount: Number(item.totalAmount),
      datasetSlug: item.dataset?.slug || null,
    })),
    payments: order.payments.map((payment) => ({
      id: payment.id,
      provider: payment.provider,
      status: payment.status,
      amount: Number(payment.amount),
      createdAt: payment.createdAt.toISOString(),
    })),
  }));
  return NextResponse.json({ ok: true, orders: payload });
}

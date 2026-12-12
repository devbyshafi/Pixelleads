import { getSessionUser } from "@/server/auth/session.mjs";
import { getOrderStatus } from "@/server/orders/status.mjs";
import { billingDocument } from "@/server/orders/billing.mjs";
import { GUEST_ORDER_COOKIE, hasGuestOrderAccess } from "@/server/orders/guest-access.mjs";

export async function GET(request, context) {
  const { orderId, type } = await context.params;
  const user = await getSessionUser();
  const guestAccess = hasGuestOrderAccess(orderId, request.cookies.get(GUEST_ORDER_COOKIE)?.value);
  const order = await getOrderStatus(orderId, { userId: user?.id, guestAccess });
  const html = order && billingDocument(order, type);
  if (!html) return new Response("Document unavailable.", { status: 404, headers: { "Cache-Control": "private, no-store" } });
  return new Response(html, { headers: {
    "Content-Type": "text/html; charset=utf-8",
    "Content-Disposition": `attachment; filename="Pixelleads-${type}-${order.id}.html"`,
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
    "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
  } });
}

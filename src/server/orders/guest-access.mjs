import { createHmac, timingSafeEqual } from "node:crypto";
import { requireAuthSecret } from "../env.mjs";

export const GUEST_ORDER_COOKIE = "pixelleads_guest_order";
const ACCESS_SECONDS = 90 * 24 * 60 * 60;
const UUID = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

export function isOrderId(value) {
  return typeof value === "string" && UUID.test(value);
}

export function orderStatusPath(orderId) {
  return `/order/status/${orderId}`;
}

function signOrder(orderId, expiresAt, secret) {
  return createHmac("sha256", secret)
    .update(`pixelleads:guest-order:${orderId}:${expiresAt}`)
    .digest();
}

export function createGuestOrderAccess(orderId, secret) {
  const expiresAt = Math.floor(Date.now() / 1000) + ACCESS_SECONDS;
  return {
    name: GUEST_ORDER_COOKIE,
    value: `${expiresAt}.${signOrder(orderId, expiresAt, secret).toString("base64url")}`,
    path: orderStatusPath(orderId),
    maxAge: ACCESS_SECONDS,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  };
}

export function hasGuestOrderAccess(orderId, token) {
  if (!isOrderId(orderId) || typeof token !== "string") return false;
  const match = /^(\d{10})\.([A-Za-z0-9_-]{43})$/.exec(token);
  if (!match || Number(match[1]) <= Date.now() / 1000) return false;

  const signature = Buffer.from(match[2], "base64url");
  return timingSafeEqual(signature, signOrder(orderId, match[1], requireAuthSecret()));
}

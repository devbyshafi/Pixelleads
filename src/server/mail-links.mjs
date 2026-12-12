import { createCipheriv, createDecipheriv, createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { appEnv, requireAuthSecret } from "./env.mjs";

function signature(purpose, id) {
  return createHmac("sha256", requireAuthSecret()).update(purpose + ":" + id).digest("base64url");
}

export function validKey(purpose, id, value) {
  if (typeof value !== "string" || !/^[a-zA-Z0-9_-]{43}$/.test(value)) return false;
  return timingSafeEqual(Buffer.from(signature(purpose, id)), Buffer.from(value));
}

export function siteLink(path) {
  return new URL(path, appEnv.appUrl).toString();
}

export function quoteLink(id) {
  return siteLink("/quotes/" + id + "?key=" + signature("quote", id));
}

// Keep the recipient address out of links and access logs.
function subscriberKey() {
  return createHmac("sha256", requireAuthSecret()).update("pixelleads-unsubscribe-v1").digest();
}

export function subscriberToken(email) {
  const nonce = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", subscriberKey(), nonce);
  const data = Buffer.concat([cipher.update(email, "utf8"), cipher.final()]);
  return Buffer.concat([nonce, cipher.getAuthTag(), data]).toString("base64url");
}

export function subscriberEmail(token) {
  if (typeof token !== "string" || !/^[a-zA-Z0-9_-]{42,600}$/.test(token)) return null;
  try {
    const data = Buffer.from(token, "base64url");
    const cipher = createDecipheriv("aes-256-gcm", subscriberKey(), data.subarray(0, 12));
    cipher.setAuthTag(data.subarray(12, 28));
    return Buffer.concat([cipher.update(data.subarray(28)), cipher.final()]).toString("utf8");
  } catch {
    return null;
  }
}

export function unsubscribeLink(email) {
  return siteLink("/unsubscribe?token=" + subscriberToken(email));
}

export function campaignJobId(campaignId, email) {
  return "campaign-" + campaignId + "-" + createHash("sha256").update(email).digest("hex");
}

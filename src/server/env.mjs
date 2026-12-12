import path from "node:path";

const cwd = process.cwd();
const rawAppUrl =
  process.env.APP_URL ||
  process.env.NEXTAUTH_URL ||
  process.env.NEXT_PUBLIC_APP_URL ||
  "";
const rawAuthSecret = process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET || "";

export const appEnv = {
  appUrl: rawAppUrl || "http://localhost:3000",
  storageRoot:
    process.env.APP_STORAGE_ROOT || path.join(cwd, "storage"),
  redisUrl: process.env.REDIS_URL || "redis://127.0.0.1:6379",
  stripeSecretKey: process.env.STRIPE_SECRET_KEY || "",
  stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET || "",
  stripeCurrency: process.env.STRIPE_CURRENCY || "usd",
  postmarkToken: process.env.POSTMARK_SERVER_TOKEN || "",
  postmarkFromEmail: process.env.POSTMARK_FROM_EMAIL || "",
  salesNotificationEmail: process.env.SALES_NOTIFICATION_EMAIL || "",
  authSecret: rawAuthSecret,
};

export function getStoragePath(...parts) {
  return path.join(appEnv.storageRoot, ...parts);
}

export function requireEnv(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function requireUrlEnvValue(name, value) {
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  try {
    return new URL(value).toString();
  } catch {
    throw new Error(`Environment variable ${name} must be a valid URL.`);
  }
}

export function requireDatabaseUrl() {
  return requireUrlEnvValue("DATABASE_URL", process.env.DATABASE_URL || "");
}

export function requireAppUrl() {
  return requireUrlEnvValue("APP_URL", rawAppUrl);
}

export function requireAuthSecret() {
  if (!rawAuthSecret) {
    throw new Error("Missing required environment variable: AUTH_SECRET or NEXTAUTH_SECRET.");
  }

  if (rawAuthSecret.length < 32) {
    throw new Error("AUTH_SECRET must be at least 32 characters long.");
  }

  return rawAuthSecret;
}

export function validateAuthRuntimeEnv() {
  return {
    appUrl: requireAppUrl(),
    databaseUrl: requireDatabaseUrl(),
    authSecret: requireAuthSecret(),
  };
}

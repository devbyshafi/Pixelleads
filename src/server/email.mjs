import nodemailer from "nodemailer";
import { ServerClient } from "postmark";
import { appEnv } from "./env.mjs";
import prisma from "./prisma.mjs";
import { getQueue, QUEUE_NAMES } from "./queue.mjs";
import { campaignJobId, siteLink, unsubscribeLink } from "./mail-links.mjs";

const esc = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");

export function mailMode() {
  const host = new URL(appEnv.appUrl).hostname;
  if (process.env.EMAIL_MODE === "preview" || /^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(host)) return "preview";
  if (appEnv.postmarkFromEmail && appEnv.postmarkToken) return "postmark";
  if (process.env.SMTP2GO_API_KEY) return "smtp2go";
  if (process.env.SMTP_USER && process.env.SMTP_PASS) return "smtp";
  return "unconfigured";
}

export function composeEmail({ to, subject, text, tag, link, label, metadata, replyTo, unsubscribe }) {
  const action = link ? `<p style="margin:26px 0"><a href="${esc(link)}" style="background:#123f30;color:white;padding:12px 18px;border-radius:10px;text-decoration:none;font-weight:bold">${esc(label)}</a></p>` : "";
  const content = esc(text).replaceAll("\n", "<br>");
  return {
    to, subject, tag, metadata, replyTo, unsubscribe,
    text: text + (link ? "\n\n" + label + "\n" + link : "") + (unsubscribe ? "\n\nUnsubscribe\n" + unsubscribe : ""),
    html: `<div style="max-width:600px;margin:auto;font:16px/1.55 Arial,sans-serif;color:#15382c;padding:24px">
      <strong style="font-size:22px">Pixelleads</strong><h1 style="font-size:24px;line-height:1.25">${esc(subject)}</h1>
      <p>${content}</p>${action}<hr style="border:none;border-top:1px solid #cfdfd6;margin-top:32px">
      <p style="font-size:14px">${unsubscribe ? '<a href="' + esc(unsubscribe) + '">Unsubscribe from catalog updates</a>' : '<a href="' + esc(siteLink("/contact")) + '">Contact support</a>'}</p></div>`,
  };
}

export function jobSummary(message) {
  // Never retain reset links, addresses or message bodies in the operational logs.
  return { tag: message.tag || "transactional", ...Object.fromEntries(
    ["orderId", "campaignId", "threadId", "quoteId", "requestId"]
      .filter((key) => message.metadata?.[key]).map((key) => [key, message.metadata[key]])
  ) };
}

export async function queueEmail(message, jobId) {
  const mode = mailMode();
  if (mode === "preview") {
    await prisma.jobRun.create({ data: {
      queue: QUEUE_NAMES.EMAIL_DELIVERY, name: "email.preview", status: "COMPLETED",
      payload: jobSummary(message), attempts: 1, completedAt: new Date(),
    } });
    return { preview: true };
  }
  if (mode === "unconfigured") throw new Error("Email delivery is not configured.");
  const sensitive = ["password-reset", "staff-invite", "quote-sent"].includes(message.tag);
  const options = { jobId, ...(sensitive ? { removeOnComplete: true, removeOnFail: true } : {}) };
  await getQueue(QUEUE_NAMES.EMAIL_DELIVERY).add("email.send", message, options);
  return { queued: true };
}

let postmarkClient;
let transport;
export async function sendEmailJob(message) {
  const mode = mailMode();
  if (mode === "preview") return { preview: true };
  if (mode === "unconfigured") throw new Error("Email delivery is not configured.");
  if (message.tag === "newsletter") {
    // Recheck consent just before sending, even for a retried job.
    const subscriber = await prisma.newsletterSignup.findUnique({ where: { email: message.to } });
    if (!subscriber || subscriber.unsubscribedAt) return { unsubscribed: true };
  }
  const { to, subject, html, text, tag, replyTo, unsubscribe } = message;
  const headers = unsubscribe ? { "List-Unsubscribe": "<" + unsubscribe + ">" } : {};
  const from = process.env.SMTP_FROM || "noreply@pixelleads.store";
  if (mode === "postmark") {
    postmarkClient ||= new ServerClient(appEnv.postmarkToken);
    const result = await postmarkClient.sendEmail({
      From: appEnv.postmarkFromEmail, To: to, Subject: subject, HtmlBody: html, TextBody: text,
      MessageStream: tag === "newsletter" ? (process.env.POSTMARK_BROADCAST_STREAM || "broadcast") : "outbound",
      Tag: tag, ReplyTo: replyTo, Headers: Object.entries(headers).map(([Name, Value]) => ({ Name, Value })),
    });
    if (result?.ErrorCode) throw new Error("Postmark declined the email.");
    return { sent: true };
  }
  if (mode === "smtp2go") {
    const response = await fetch("https://api.smtp2go.com/v3/email/send", {
      method: "POST", signal: AbortSignal.timeout(15000), headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: process.env.SMTP2GO_API_KEY, sender: from, to: [to], subject, text_body: text,
        html_body: html, reply_to: replyTo ? [replyTo] : [], custom_headers: Object.entries(headers).map(([header, value]) => ({ header, value })),
      }),
    });
    const result = await response.json();
    if (!response.ok || result?.data?.succeeded !== 1) throw new Error("SMTP2GO declined the email.");
    return { sent: true };
  }
  const port = Number(process.env.SMTP_PORT || 587);
  transport ||= nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.smtp2go.com", port, secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }, tls: { minVersion: "TLSv1.2" },
    connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 20000,
  });
  await transport.sendMail({ from, to, subject, text, html, replyTo, headers });
  return { sent: true };
}

export async function queueOrderUpdate(orderId, event) {
  const order = await prisma.order.findUnique({
    where: { id: orderId }, select: {
      userId: true, currency: true, totalAmount: true, user: { select: { email: true } },
      manualPaymentSubmission: { select: { contactEmail: true } },
      items: { select: { title: true, quantity: true, type: true } },
    },
  });
  const to = order?.user?.email || order?.manualPaymentSubmission?.contactEmail;
  if (!to) return;
  const updates = {
    received: ["Payment proof received", "We received your order and will check your payment before preparing your file."],
    verified: ["Payment verified", "Your payment has been verified. We’ll let you know when your order is ready."],
    rejected: ["Payment proof rejected", "We couldn’t verify your proof. Please contact support with this order reference before sending any additional payment."],
    delivered: ["Your Pixelleads order is ready", "Your order is ready for download."],
  };
  const [subject, detail] = updates[event];
  const items = order.items.map((item) => item.title + (item.type === "DATASET" ? " · " + item.quantity.toLocaleString("en-US") + " records" : ""));
  const total = new Intl.NumberFormat("en-US", { style: "currency", currency: order.currency }).format(order.totalAmount);
  const guest = !order.userId;
  const downloads = event === "delivered" && !guest;
  const text = [detail, items.join("\n"), "Total " + total, "Order reference " + orderId,
    guest && "Open this link in the same browser you used at checkout. For help, send your order reference to support."].filter(Boolean).join("\n\n");
  return queueEmail(composeEmail({
    to, subject, text, tag: "order-" + event, metadata: { orderId },
    link: siteLink(downloads ? "/account/downloads" : "/order/status/" + orderId),
    label: downloads ? "Open downloads" : "View order status",
  }), "order-" + event + "-" + orderId);
}

export async function queueOrderFulfilledEmail({ orderId }) {
  return queueOrderUpdate(orderId, "delivered");
}

export async function queueCustomOrderEmails({ requestId, contactName, contactEmail, company, brief }) {
  await queueEmail(composeEmail({
    to: contactEmail, subject: "We received your custom order request", tag: "custom-order-confirmation", metadata: { requestId },
    text: `Hi ${contactName},\n\nOur team will review your custom request. We’ll email you when your quote is ready.\n\nRequest reference ${requestId}\n\n${brief}`,
  }));
  if (appEnv.salesNotificationEmail) {
    await queueEmail(composeEmail({
      to: appEnv.salesNotificationEmail, subject: "New custom order request", tag: "custom-order-internal", metadata: { requestId },
      text: [contactName, contactEmail, company, brief].filter(Boolean).join("\n\n"),
      link: siteLink("/admin/quotes?requestId=" + requestId), label: "Prepare a quote",
    }));
  }
}

export function queueStaffInviteEmail({ email, name, role, inviteUrl, expiresAt }) {
  return queueEmail(composeEmail({
    to: email, subject: "Your Pixelleads account invite", tag: "staff-invite",
    text: `Hi${name ? " " + name : ""},\n\nYou’ve been invited to Pixelleads as ${role}. This link expires at ${expiresAt.toISOString()}.`,
    link: inviteUrl, label: "Activate account",
  }));
}

export function queuePasswordResetEmail({ email, name, resetUrl, expiresAt }) {
  return queueEmail(composeEmail({
    to: email, subject: "Reset your Pixelleads password", tag: "password-reset",
    text: `Hi${name ? " " + name : ""},\n\nUse the link below to reset your password. It expires at ${expiresAt.toISOString()}. If you didn’t request this, ignore this email.`,
    link: resetUrl, label: "Reset password",
  }));
}

export function campaignMessage(campaign, email) {
  return composeEmail({
    to: email, subject: campaign.subject, text: campaign.body, tag: "newsletter", metadata: { campaignId: campaign.id },
    link: siteLink("/datasets"), label: "Browse datasets", unsubscribe: unsubscribeLink(email),
  });
}

export async function queueCampaign(campaign, recipients) {
  if (mailMode() === "unconfigured") throw new Error("Email delivery is not configured.");
  if (mailMode() === "preview") {
    await prisma.jobRun.create({ data: {
      queue: QUEUE_NAMES.EMAIL_DELIVERY, name: "campaign.preview", status: "COMPLETED",
      payload: { campaignId: campaign.id, recipients: recipients.length }, attempts: 1, completedAt: new Date(),
    } });
    return "PREVIEW";
  }
  // A retained job ID makes re-queueing after an interrupted batch safe.
  const queue = getQueue(QUEUE_NAMES.EMAIL_DELIVERY);
  for (let start = 0; start < recipients.length; start += 100) {
    await queue.addBulk(recipients.slice(start, start + 100).map(({ email }) => ({
      name: "email.send", data: campaignMessage(campaign, email),
      opts: { jobId: campaignJobId(campaign.id, email), removeOnComplete: { age: 604800 }, removeOnFail: { age: 604800 } },
    })));
  }
  return "QUEUED";
}

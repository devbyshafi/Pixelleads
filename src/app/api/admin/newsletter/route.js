import { z } from "zod";
import prisma from "@/server/prisma.mjs";
import { authorizeWorkspace, failure } from "@/server/admin/communications.mjs";
import { writeAuditLog } from "@/server/audit.mjs";
import { mailMode, queueCampaign } from "@/server/email.mjs";

const id = z.string().uuid();
const input = z.discriminatedUnion("action", [
  z.object({ action: z.literal("unsubscribe"), email: z.string().email().max(254) }),
  z.object({ action: z.literal("draft"), id: id.optional(), subject: z.string().trim().min(2).max(150).regex(/^[^\r\n]+$/), body: z.string().trim().min(5).max(10000) }),
  z.object({ action: z.literal("queue"), id, recipients: z.number().int().positive(), subject: z.string(), body: z.string() }),
  z.object({ action: z.literal("delete"), id }),
]);

export async function POST(request) {
  const auth = await authorizeWorkspace(request, "newsletter");
  if (!auth.ok) return auth.response;
  const result = input.safeParse(await request.json().catch(() => null));
  if (!result.success) return failure("Review the subject, content and active subscriber count.");
  const data = result.data;
  const actorUserId = auth.user.id;
  if (data.action === "unsubscribe") {
    await prisma.$transaction(async (tx) => {
      const change = await tx.newsletterSignup.updateMany({ where: { email: data.email, unsubscribedAt: null }, data: { unsubscribedAt: new Date() } });
      if (change.count) await writeAuditLog({ db: tx, actorUserId, action: "newsletter.unsubscribe", entityType: "NewsletterSignup" });
    });
    return Response.json({ ok: true, message: "Unsubscribed." });
  }
  const audit = { actorUserId, action: "campaign." + data.action, entityType: "NewsletterCampaign" };
  if (data.action === "draft") {
    const draft = { subject: data.subject, body: data.body };
    const campaignId = await prisma.$transaction(async (tx) => {
      let entityId = data.id;
      if (data.id) {
        const update = await tx.newsletterCampaign.updateMany({ where: { id: data.id, status: "DRAFT" }, data: draft });
        if (!update.count) return null;
      } else {
        entityId = (await tx.newsletterCampaign.create({ data: draft })).id;
      }
      await writeAuditLog({ ...audit, entityId, db: tx });
      return entityId;
    });
    if (!campaignId) return failure("This draft changed. Refresh and try again.", 409);
    return Response.json({ ok: true, id: campaignId, message: "Draft saved." });
  }
  if (data.action === "delete") {
    const change = await prisma.newsletterCampaign.deleteMany({ where: { id: data.id, status: "DRAFT" } });
    if (!change.count) return failure("Only drafts can be deleted.", 409);
    await writeAuditLog({ ...audit, entityId: data.id });
    return Response.json({ ok: true, message: "Draft deleted." });
  }
  if (mailMode() === "unconfigured") return failure("Configure email delivery before queueing campaigns.");
  const ready = await prisma.$transaction(async (tx) => {
    const campaign = await tx.newsletterCampaign.findUnique({ where: { id: data.id } });
    if (!campaign || campaign.subject !== data.subject || campaign.body !== data.body) return null;
    const recipients = await tx.newsletterSignup.findMany({ where: { unsubscribedAt: null }, select: { email: true } });
    if (!recipients.length || recipients.length !== data.recipients) return null;
    const claim = await tx.newsletterCampaign.updateMany({
      where: { id: data.id, status: "DRAFT", subject: data.subject, body: data.body },
      data: { status: "QUEUING", recipientCount: recipients.length },
    });
    if (!claim.count) return null;
    await writeAuditLog({ ...audit, db: tx, entityId: data.id, metadata: { count: recipients.length } });
    return { campaign, recipients };
  });
  if (!ready) return failure("The campaign or subscriber count changed. Refresh to review again.", 409);
  let status;
  try {
    status = await queueCampaign(ready.campaign, ready.recipients);
  } catch {
    await prisma.newsletterCampaign.update({ where: { id: data.id }, data: { status: "FAILED" } });
    return failure("Queueing was interrupted. Check the email queue before sending any further updates.", 503);
  }
  await prisma.newsletterCampaign.update({ where: { id: data.id }, data: { status, queuedAt: new Date() } });
  return Response.json({ ok: true, message: status === "PREVIEW" ? "Preview recorded. No email was sent." : "Campaign queued." });
}

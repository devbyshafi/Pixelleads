import { z } from "zod";
import { authorizeWorkspace, failure } from "@/server/admin/communications.mjs";
import { ADMIN_ROLES } from "@/server/auth/roles.mjs";
import { composeEmail, mailMode, queueEmail } from "@/server/email.mjs";
import { writeAuditLog } from "@/server/audit.mjs";
import prisma from "@/server/prisma.mjs";

const identity = { id: z.string().uuid(), version: z.string().datetime() };
const input = z.discriminatedUnion("action", [
  z.object({ ...identity, action: z.literal("assign"), assignedToId: z.string().uuid().or(z.literal("")),
    status: z.enum(["OPEN", "WAITING_ON_TEAM", "WAITING_ON_CUSTOMER", "CLOSED"]) }),
  z.object({ ...identity, action: z.literal("reply"), body: z.string().trim().min(1).max(5000) }),
  z.object({ ...identity, action: z.literal("note"), body: z.string().trim().min(1).max(5000) }),
]);

export async function POST(request) {
  const auth = await authorizeWorkspace(request, "support");
  if (!auth.ok) return auth.response;
  const result = input.safeParse(await request.json().catch(() => null));
  if (!result.success) return failure("Check your message and thread details.");
  const { action, body, id, version, status, assignedToId } = result.data;
  const thread = await prisma.supportThread.findUnique({ where: { id } });
  if (!thread) return failure("Conversation unavailable.", 404);
  const preview = mailMode() === "preview";
  if (action === "reply" && (!thread.contactEmail || mailMode() === "unconfigured")) return failure("No email delivery method is available.");
  if (assignedToId) {
    const person = await prisma.user.findFirst({ where: { id: assignedToId, roleAssignments: { some: { role: { in: ADMIN_ROLES } } } }, select: { id: true } });
    if (!person) return failure("Choose an active team member.");
  }
  const updated = await prisma.$transaction(async (tx) => {
    const change = await tx.supportThread.updateMany({
      where: { id, updatedAt: new Date(version) },
      data: action === "assign" ? { assignedToId: assignedToId || null, status } :
        { status: action === "reply" && !preview ? "WAITING_ON_CUSTOMER" : thread.status, updatedAt: new Date() },
    });
    if (!change.count) return false;
    let message = null;
    if (body) {
      message = await tx.supportMessage.create({ data: {
        threadId: id, authorId: auth.user.id,
        body: (action === "note" ? "Internal note" : preview ? "Email preview" : "Email reply") + "\n" + body,
      } });
    }
    await writeAuditLog({ db: tx, actorUserId: auth.user.id, action: "support." + action, entityType: "SupportThread", entityId: id, metadata: { status, assignedToId } });
    return { message };
  });
  if (!updated) return failure("This conversation changed. Refresh before saving.", 409);
  if (action === "reply") {
    try {
      await queueEmail(composeEmail({
        to: thread.contactEmail, subject: "Pixelleads support · " + id.slice(0, 8), text: body,
        tag: "support-reply", metadata: { threadId: id },
        replyTo: thread.category === "REFUND" ? (process.env.REFUND_TO_EMAIL || "refund@pixelleads.store") : (process.env.CONTACT_TO_EMAIL || "support@pixelleads.store"),
      }), "reply-" + updated.message.id);
    } catch {
      await prisma.supportMessage.update({ where: { id: updated.message.id }, data: { body: "Not sent\n" + body } });
      await prisma.supportThread.updateMany({ where: { id, status: "WAITING_ON_CUSTOMER" }, data: { status: "WAITING_ON_TEAM" } });
      return failure("Reply saved but delivery failed. Refresh and retry.", 503);
    }
  }
  return Response.json({ ok: true, message: action !== "reply" ? "Changes saved." : preview ? "Email preview saved." : "Reply queued." });
}

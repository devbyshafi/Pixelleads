import { z } from "zod";
import { getSessionUser } from "./auth/session.mjs";
import { composeEmail, queueEmail } from "./email.mjs";
import { siteLink } from "./mail-links.mjs";
import prisma from "./prisma.mjs";
import { identifyTrafficVisitorFromRequest } from "./traffic/service.mjs";

const fields = {
  name: z.string().trim().min(1).max(160).regex(/^[^\r\n]+$/),
  email: z.string().trim().email().max(254).toLowerCase(),
};
const body = z.string().trim().min(1).max(10000);
const refund = z.object({
  ...fields, orderId: z.string().trim().min(1).max(128).regex(/^[^\r\n]+$/), reason: body,
});
const contact = z.discriminatedUnion("contactMethod", [
  z.object({ ...fields, contactMethod: z.literal("email"), message: body }),
  z.object({ name: fields.name, contactMethod: z.literal("whatsapp"), phone: z.string().trim().max(40).regex(/^\+?[0-9 ()-]*\d[0-9 ()-]*$/), message: body }),
]);

export async function receiveMessage(request, category) {
  const isRefund = category === "REFUND";
  const input = await request.json().catch(() => null);
  if (!isRefund && input && typeof input === "object" && !input.contactMethod) input.contactMethod = "email";
  const result = (isRefund ? refund : contact).safeParse(input);
  if (!result.success) return Response.json({ ok: false, error: "Check the contact details and message." }, { status: 400 });
  const { name, email, phone, orderId, reason, message } = result.data;
  const user = await getSessionUser();
  const content = reason || message;
  const subject = isRefund ? "Refund request · " + orderId : "Support request from " + name;
  try {
    const order = orderId && user && z.string().uuid().safeParse(orderId).success
      ? await prisma.order.findFirst({ where: { id: orderId, userId: user.id }, select: { id: true } }) : null;
    const thread = await prisma.supportThread.create({
      data: {
        category, subject, userId: user?.id, contactEmail: email, phone, contactName: name,
        orderReference: orderId, orderId: order?.id,
        messages: { create: { body: content, authorId: user?.id } },
      },
    });
    // The inbox is the durable record. A mail outage should never ask the
    // customer to submit a second copy of the same message.
    const to = (isRefund ? process.env.REFUND_TO_EMAIL : process.env.CONTACT_TO_EMAIL) || process.env.TO_EMAIL ||
      (isRefund ? "refund@pixelleads.store" : "support@pixelleads.store");
    await queueEmail(composeEmail({
      to, subject, replyTo: email, tag: isRefund ? "refund" : "support", metadata: { threadId: thread.id },
      text: [name, email || phone, content].join("\n\n"),
      link: siteLink("/admin/support?thread=" + thread.id), label: "Open conversation",
    })).catch(() => console.error("Support inbox notification unavailable", thread.id));
    if (!isRefund && email) {
      await identifyTrafficVisitorFromRequest(request, { name, email }).catch(() => {});
    }
    return Response.json({ ok: true, reference: thread.id.slice(0, 8) });
  } catch {
    return Response.json({ ok: false, error: "Couldn’t save your request. Please try again." }, { status: 503 });
  }
}

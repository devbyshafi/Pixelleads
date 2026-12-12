import { z } from "zod";
import prisma from "./prisma.mjs";
import { composeEmail, queueEmail } from "./email.mjs";
import { siteLink } from "./mail-links.mjs";

const optionalText = z.string().trim().max(300).nullish();
const legacy = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().max(254).email().toLowerCase(),
  phone: optionalText, whatsapp: optionalText, company: optionalText, website: optionalText,
  country: optionalText, category: optionalText, region: optionalText, volume: optionalText,
  deadline: optionalText, format: optionalText, filters: z.string().trim().max(3000).nullish(),
  budget: z.union([z.number(), z.string().trim().max(80)]).nullish(),
});
const list = (value) => (value || "").split(",").map((part) => part.trim()).filter(Boolean);

export async function saveLegacyCustomRequest(request, requireTarget) {
  const result = legacy.safeParse(await request.json().catch(() => null));
  if (!result.success || (requireTarget && (!result.data.category || !result.data.region))) {
    return Response.json({ ok: false, error: "Check the name, email and targeting details." }, { status: 400 });
  }
  const data = result.data;
  const budget = Number(String(data.budget || "").replace(/[$,\s]/g, ""));
  const brief = [
    ["Phone", data.phone], ["WhatsApp", data.whatsapp], ["Website", data.website],
    ["Country", data.country], ["Category", data.category], ["Region", data.region],
    ["Volume", data.volume], ["Filters", data.filters], ["Deadline", data.deadline],
    ["Format", data.format], ["Budget", data.budget],
  ].filter((pair) => pair[1]).map(([label, value]) => label + ": " + value).join("\n") || "Custom dataset request";
  let record;
  try {
    record = await prisma.customOrderRequest.create({
      data: {
        contactName: data.name, contactEmail: data.email, company: data.company || null, brief,
        targetRegions: list(data.region), targetIndustries: list(data.category),
        desiredFormat: data.format || (requireTarget ? "CSV" : null),
        budget: budget > 0 && budget <= 99999999.99 ? budget : null, currency: "USD",
      },
    });
  } catch {
    return Response.json({ ok: false, error: "Could not save your request." }, { status: 503 });
  }
  // The older forms sent only an internal notification. Avoid emailing anyone
  // else or asking for a duplicate submission if the worker is unavailable.
  await queueEmail(composeEmail({
    to: process.env.SALES_NOTIFICATION_EMAIL || process.env.TO_EMAIL || "orders@pixelleads.store",
    subject: "New custom order request", replyTo: data.email, tag: "custom-order-internal",
    metadata: { requestId: record.id }, text: [data.name, data.email, data.company, brief].filter(Boolean).join("\n\n"),
    label: "Prepare a quote", link: siteLink("/admin/quotes?requestId=" + record.id),
  })).catch(() => console.error("Custom request notification unavailable", record.id));
  return Response.json({ ok: true });
}

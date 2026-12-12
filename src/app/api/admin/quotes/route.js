import { authorizeWorkspace, failure } from "@/server/admin/communications.mjs";
import { draftInput, sendInput, prepareQuote, emailQuote } from "@/server/quotes.mjs";

export async function POST(request) {
  const auth = await authorizeWorkspace(request, "quotes");
  if (!auth.ok) return auth.response;
  const body = await request.json().catch(() => null);
  const parsed = (body?.action === "draft" ? draftInput : sendInput).safeParse(body);
  if (!parsed.success) return failure("Check the scope, item descriptions, quantities, prices and expiry.");
  const saved = await prepareQuote(auth.user.id, parsed.data);
  if (!saved) return failure("The request changed, the quote expired, or the total is invalid. Refresh and review before trying again.", 409);
  if (parsed.data.action === "draft") return Response.json({ ok: true, id: saved.quote.id, message: "Draft saved." });
  try {
    const result = await emailQuote(saved);
    return Response.json({ ok: true, message: result?.preview ? "Quote published. Email preview recorded. Share the private link below." : "Quote published and email queued." });
  } catch {
    return Response.json({ ok: true, message: "Quote published. Email was unavailable. Copy the private link for the customer." });
  }
}

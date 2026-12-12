import { saveLegacyCustomRequest } from "@/server/legacy-custom-request.mjs";

export const runtime = "nodejs";

export async function GET() {
  return Response.json({ ok: true, route: "/api/orders/email", note: "Legacy custom request endpoint." });
}

export async function POST(request) {
  return saveLegacyCustomRequest(request, false);
}

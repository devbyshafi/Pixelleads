import { receiveMessage } from "@/server/support.mjs";

export const runtime = "nodejs";

export function POST(request) {
  return receiveMessage(request, "CONTACT");
}

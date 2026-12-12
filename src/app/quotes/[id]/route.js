import { NextResponse } from "next/server";
import { z } from "zod";
import { siteLink, validKey } from "@/server/mail-links.mjs";

// Strip the email capability before the customer loads a tracked page.
export async function GET(request, { params }) {
  const { id } = await params;
  const key = request.nextUrl.searchParams.get("key");
  const valid = z.string().uuid().safeParse(id).success && validKey("quote", id, key);
  const response = NextResponse.redirect(siteLink(valid ? "/account/quotes/" + id : "/account/quotes"));
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("Referrer-Policy", "no-referrer");
  if (valid) {
    response.cookies.set("pl_quote_" + id, key, {
      httpOnly: true, sameSite: "lax", secure: siteLink("/").startsWith("https:"), path: "/account/quotes/" + id, maxAge: 3600,
    });
  }
  return response;
}

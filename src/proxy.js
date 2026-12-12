import { NextResponse } from "next/server";

// Server layouts do not receive the requested subpage. Preserve it for sign-in.
export function proxy(request) {
  const headers = new Headers(request.headers);
  const url = request.nextUrl.clone();
  url.searchParams.delete("_rsc");
  headers.set("x-pixelleads-return-to", url.pathname + url.search);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/account/:path*", "/admin/:path*"],
};

import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    credentials: {
      id: "credentials",
      name: "Email and Password",
      type: "credentials",
      signinUrl: "/login",
      callbackUrl: "/account",
    },
  });
}

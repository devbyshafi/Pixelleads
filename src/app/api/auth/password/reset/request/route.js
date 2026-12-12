import { after } from "next/server";
import { z } from "zod";

import prisma from "@/server/prisma.mjs";
import { issuePasswordResetToken } from "@/server/auth/service.mjs";
import { mailMode } from "@/server/email.mjs";

export async function POST(request) {
  const data = z.object({ email: z.string().trim().max(254).email().toLowerCase() })
    .safeParse(await request.json().catch(() => null));
  if (!data.success) return Response.json({ ok: false, error: "Enter a valid email address." }, { status: 400 });

  // Same response and timing regardless of whether an account exists.
  after(async () => {
    try {
      if (mailMode() === "unconfigured") return;
      const user = await prisma.user.findUnique({ where: { email: data.data.email }, select: { id: true } });
      if (user) await issuePasswordResetToken({ userId: user.id, expiresInHours: 1, selfService: true });
    } catch {
      console.error("Unable to queue password recovery.");
    }
  });
  return Response.json({ ok: true }, { status: 202 });
}

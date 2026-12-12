import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { z } from "zod";

import prisma from "@/server/prisma.mjs";
import { identifyTrafficVisitorFromRequest } from "@/server/traffic/service.mjs";

const registerSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(8).max(128),
  company: z.string().trim().max(160).optional().or(z.literal("")),
});

export async function POST(request) {
  try {
    const payload = registerSchema.parse(await request.json());
    const existing = await prisma.user.findUnique({
      where: { email: payload.email },
      select: { id: true },
    });

    if (existing) {
      return NextResponse.json(
        { ok: false, error: "An account already exists for that email." },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(payload.password, 12);
    const user = await prisma.user.create({
      data: {
        name: payload.name,
        email: payload.email,
        company: payload.company || null,
        passwordHash,
        roleAssignments: {
          create: {
            role: "CUSTOMER",
          },
        },
      },
      select: {
        id: true,
        email: true,
      },
    });
    await identifyTrafficVisitorFromRequest(request, {
      userId: user.id,
      name: payload.name,
      email: user.email,
      company: payload.company || null,
    }).catch(() => {});

    return NextResponse.json({ ok: true, user });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { ok: false, error: error.issues[0]?.message || "Invalid payload." },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { ok: false, error: error.message || "Registration failed." },
      { status: 500 }
    );
  }
}

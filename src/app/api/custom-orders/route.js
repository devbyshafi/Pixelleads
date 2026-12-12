import { NextResponse } from "next/server";
import { z } from "zod";

import { tryResolveApiAuth } from "@/server/auth/api.mjs";
import { queueCustomOrderEmails } from "@/server/email.mjs";
import prisma from "@/server/prisma.mjs";
import { identifyTrafficVisitorFromRequest } from "@/server/traffic/service.mjs";

const payloadSchema = z.object({
  contactName: z.string().trim().min(2).max(120),
  contactEmail: z.string().trim().email(),
  company: z.string().trim().max(160).optional().or(z.literal("")),
  brief: z.string().trim().min(20).max(5000),
  desiredFormat: z.string().trim().max(50).optional().or(z.literal("")),
  budget: z.number().positive().optional(),
  currency: z.string().trim().min(3).max(3).default("USD"),
  targetRegions: z.array(z.string()).optional(),
  targetIndustries: z.array(z.string()).optional(),
});

export async function POST(request) {
  const authResult = await tryResolveApiAuth(request);
  const userId = authResult.ok ? authResult.user.id : null;

  try {
    const payload = payloadSchema.parse(await request.json());
    const customOrder = await prisma.customOrderRequest.create({
      data: {
        userId: userId,
        contactName: payload.contactName,
        contactEmail: payload.contactEmail,
        company: payload.company || null,
        brief: payload.brief,
        desiredFormat: payload.desiredFormat || null,
        budget: payload.budget ?? null,
        currency: payload.currency,
        targetRegions: payload.targetRegions || [],
        targetIndustries: payload.targetIndustries || [],
      },
    });
    await queueCustomOrderEmails({
      requestId: customOrder.id,
      contactName: customOrder.contactName,
      contactEmail: customOrder.contactEmail,
      company: customOrder.company,
      brief: customOrder.brief,
    }).catch(() => console.error("Custom request notification failed", customOrder.id));
    await identifyTrafficVisitorFromRequest(request, {
      userId,
      name: customOrder.contactName,
      email: customOrder.contactEmail,
      company: customOrder.company,
    }).catch(() => {});

    return NextResponse.json({
      ok: true,
      customOrder: {
        id: customOrder.id,
        status: customOrder.status,
        createdAt: customOrder.createdAt.toISOString(),
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { ok: false, field: error.issues[0]?.path[0], error: error.issues[0]?.message || "Invalid request." },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { ok: false, error: "Could not create custom order." },
      { status: 500 }
    );
  }
}

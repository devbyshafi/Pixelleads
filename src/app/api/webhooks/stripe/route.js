import Stripe from "stripe";
import { NextResponse } from "next/server";

import { appEnv } from "@/server/env.mjs";
import { handleStripeCheckoutCompleted, handleStripeRefund } from "@/server/orders/service.mjs";

export const runtime = "nodejs";

export async function POST(request) {
  if (!appEnv.stripeSecretKey || !appEnv.stripeWebhookSecret) {
    return NextResponse.json(
      { ok: false, error: "Stripe webhook is not configured." },
      { status: 500 }
    );
  }

  const stripe = new Stripe(appEnv.stripeSecretKey);
  const signature = request.headers.get("stripe-signature");
  const rawBody = await request.text();

  let event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, appEnv.stripeWebhookSecret);
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid signature." },
      { status: 400 }
    );
  }

  switch (event.type) {
    case "checkout.session.completed":
      await handleStripeCheckoutCompleted(event.data.object);
      break;
    case "charge.refunded":
      await handleStripeRefund(event.data.object.payment_intent, event.data.object);
      break;
    default:
      break;
  }

  return NextResponse.json({ ok: true });
}

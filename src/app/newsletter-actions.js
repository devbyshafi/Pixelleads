"use server";

import { z } from "zod";
import prisma from "@/server/prisma.mjs";

const emailAddress = z.string().trim().max(254).email().toLowerCase();

export async function subscribeToNewsletter(_previous, formData) {
  const input = formData.get("email");
  const email = emailAddress.safeParse(input);
  if (!email.success) {
    return { ok: false, email: typeof input === "string" ? input.slice(0, 254) : "", message: "Enter a valid email address." };
  }

  try {
    // Respond identically for existing signups and concurrent submissions.
    await prisma.newsletterSignup.createMany({ data: [{ email: email.data, source: "homepage" }], skipDuplicates: true });
    // An old opt-out is durable. Typing somebody else's address cannot undo it.
    return { ok: true, message: "Thanks for signing up!" };
  } catch {
    return { ok: false, email: email.data, message: "We couldn’t save your signup. Please try again." };
  }
}

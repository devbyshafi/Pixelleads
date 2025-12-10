// app/api/order/route.js
export const runtime = "nodejs";

import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

/* ------------------- SMTP config ------------------- */
function getSMTP() {
  const host = process.env.SMTP_HOST?.trim() || "mail.smtp2go.com";
  const port = Number(process.env.SMTP_PORT || "2525");
  const user = process.env.SMTP_USER?.trim() || "";
  const pass = process.env.SMTP_PASS?.trim() || "";
  const from = process.env.SMTP_FROM?.trim() || "noreply@pixelleads.store";
  const to = "orders@pixelleads.store"; // fixed target
  return { host, port, user, pass, from, to };
}

/* ------------------- Mail helpers ------------------- */
function esc(s = "") {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildTransport({ host, port, user, pass }) {
  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
    tls: { minVersion: "TLSv1.2" },
  });
}

/* ------------------- Health check ------------------- */
export async function GET() {
  return NextResponse.json({ ok: true, route: "/api/order" });
}

/* ------------------- POST /api/order ------------------- */
export async function POST(req) {
  try {
    const body = await req.json();
    const {
      name = "",
      email = "",
      phone = "",
      company = "",
      category = "",
      region = "",
    } = body || {};

    if (!name.trim() || !/\S+@\S+\.\S+/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Missing or invalid name/email." },
        { status: 400 }
      );
    }

    const env = getSMTP();
    if (!env.user || !env.pass) {
      return NextResponse.json(
        { ok: false, error: "SMTP_USER or SMTP_PASS not set." },
        { status: 500 }
      );
    }

    const subject = `🧾 New Dataset Order — ${company || name}`;
    const html = `
      <div style="font-family:Inter,Arial,sans-serif;max-width:640px;margin:auto;
                  background:#0b0f19;color:#e5e7eb;padding:24px;border-radius:12px;">
        <h2 style="color:#072F1F;margin:0 0 12px;">New Order Received</h2>
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="opacity:.7">Name:</td><td>${esc(name)}</td></tr>
          <tr><td style="opacity:.7">Email:</td><td>${esc(email)}</td></tr>
          <tr><td style="opacity:.7">Phone:</td><td>${esc(
            phone || "—"
          )}</td></tr>
          <tr><td style="opacity:.7">Company:</td><td>${esc(
            company || "—"
          )}</td></tr>
          <tr><td style="opacity:.7">Category:</td><td>${esc(
            category || "—"
          )}</td></tr>
          <tr><td style="opacity:.7">Region:</td><td>${esc(
            region || "—"
          )}</td></tr>
        </table>
        <p style="margin-top:18px;font-size:13px;opacity:.7">
          Sent automatically from the PixelLeads order form.
        </p>
      </div>`;

    const transporter = buildTransport(env);

    await transporter.sendMail({
      from: env.from,
      to: env.to,
      replyTo: email,
      subject,
      html,
      text: html.replace(/<[^>]+>/g, ""),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("order mail error:", err);
    return NextResponse.json(
      { ok: false, error: err.message || "Failed to send mail." },
      { status: 500 }
    );
  }
}

export const runtime = "nodejs";

import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

/* ---------- Shared helpers (same style as your refund route) ---------- */

function buildTransport({ host, port, user, pass }) {
  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465, // false for 587/2525
    auth: { user, pass },
    tls: { minVersion: "TLSv1.2" },
  });
}

function getSMTPEnv() {
  const host = (process.env.SMTP_HOST || "smtp.smtp2go.com").trim();
  const port = Number((process.env.SMTP_PORT || "587").trim());
  const user = (process.env.SMTP_USER || "").trim();
  const pass = (process.env.SMTP_PASS || "").trim();
  const from = (process.env.SMTP_FROM || "noreply@pixelleads.store").trim();
  const to = (process.env.TO_EMAIL || "orders@pixelleads.store").trim();
  const apiKey = (process.env.SMTP2GO_API_KEY || "").trim();
  return { host, port, user, pass, from, to, apiKey };
}

function escapeHTML(s = "") {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function nl2br(s = "") {
  return String(s).replace(/\n/g, "<br/>");
}

function stripHtml(s = "") {
  return String(s).replace(/<[^>]+>/g, "");
}

/* ---------- POST /api/order ---------- */

export async function POST(req) {
  try {
    const body = await req.json();

    // Expect these from your stepper form
    const {
      // Contact
      name = "",
      email = "",
      phone = "",
      whatsapp = "",
      // Company
      company = "",
      website = "",
      country = "",
      // Dataset
      category = "",
      region = "",
      volume = "",
      filters = "",
      // Delivery
      deadline = "",
      format = "CSV",
      budget = "",
    } = body || {};

    // Minimal validation (keep it practical)
    if (
      !name.trim() ||
      !/\S+@\S+\.\S+/.test(email) ||
      !category.trim() ||
      !region.trim()
    ) {
      return NextResponse.json(
        {
          ok: false,
          error: "Missing required fields (name, email, category, region).",
        },
        { status: 400 }
      );
    }

    const env = getSMTPEnv();
    if (!env.user || !env.pass) {
      return NextResponse.json(
        { ok: false, error: "SMTP_USER/SMTP_PASS not set." },
        { status: 500 }
      );
    }

    const subject = `New Order Request — ${company || name}`;
    const html = `
      <div style="font-family:Inter,Arial,sans-serif;max-width:720px;padding:20px;background:#0b0f19;color:#e5e7eb;border-radius:14px">
        <h2 style="color:#072F1F;margin:0 0 14px;">New Order Request</h2>

        <table style="width:100%;border-collapse:separate;border-spacing:0 8px">
          <tbody>
            <tr><td style="width:160px;opacity:.75">Name</td><td><b>${escapeHTML(
              name
            )}</b></td></tr>
            <tr><td style="opacity:.75">Email</td><td>${escapeHTML(
              email
            )}</td></tr>
            <tr><td style="opacity:.75">Phone</td><td>${escapeHTML(
              phone || "—"
            )}</td></tr>
            <tr><td style="opacity:.75">WhatsApp</td><td>${escapeHTML(
              whatsapp || "—"
            )}</td></tr>

            <tr><td colspan="2" style="padding-top:8px;border-top:1px solid #1f2937"></td></tr>

            <tr><td style="opacity:.75">Company</td><td>${escapeHTML(
              company || "—"
            )}</td></tr>
            <tr><td style="opacity:.75">Website</td><td>${escapeHTML(
              website || "—"
            )}</td></tr>
            <tr><td style="opacity:.75">Country</td><td>${escapeHTML(
              country || "—"
            )}</td></tr>

            <tr><td colspan="2" style="padding-top:8px;border-top:1px solid #1f2937"></td></tr>

            <tr><td style="opacity:.75">Category</td><td>${escapeHTML(
              category
            )}</td></tr>
            <tr><td style="opacity:.75">Region</td><td>${escapeHTML(
              region
            )}</td></tr>
            <tr><td style="opacity:.75">Desired volume</td><td>${escapeHTML(
              volume || "—"
            )}</td></tr>
            <tr><td style="vertical-align:top;opacity:.75">Filters</td><td>${nl2br(
              escapeHTML(filters || "—")
            )}</td></tr>

            <tr><td colspan="2" style="padding-top:8px;border-top:1px solid #1f2937"></td></tr>

            <tr><td style="opacity:.75">Deadline</td><td>${escapeHTML(
              deadline || "—"
            )}</td></tr>
            <tr><td style="opacity:.75">Format</td><td>${escapeHTML(
              format || "CSV"
            )}</td></tr>
            <tr><td style="opacity:.75">Budget</td><td>${escapeHTML(
              budget || "—"
            )}</td></tr>
          </tbody>
        </table>

        <p style="margin-top:16px;font-size:12px;opacity:.7">Sent from the PixelLeads Order form.</p>
      </div>
    `;
    const text = stripHtml(html);

    /* --- Preferred: SMTP2GO HTTP API if you set SMTP2GO_API_KEY --- */
    if (env.apiKey) {
      try {
        const resp = await fetch("https://api.smtp2go.com/v3/email/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            api_key: env.apiKey,
            to: [env.to],
            sender: env.from,
            subject,
            text_body: text,
            html_body: html,
            reply_to: [email],
          }),
        });
        const data = await resp.json();
        if (resp.ok && data?.data?.succeeded === 1) {
          return NextResponse.json({ ok: true });
        }
        // fall through to SMTP if API returns failure
      } catch (apiErr) {
        // continue to SMTP attempts
      }
    }

    /* --- SMTP attempts (same pattern as your refund route) --- */
    const attempts = [
      { host: env.host, port: env.port },
      { host: env.host, port: 2525 },
      { host: "mail.smtp2go.com", port: 587 },
    ];

    let lastErr = null;
    for (const cfg of attempts) {
      try {
        const transporter = buildTransport({
          ...cfg,
          user: env.user,
          pass: env.pass,
        });
        await transporter.verify();
        await transporter.sendMail({
          from: env.from,
          to: env.to,
          replyTo: email,
          subject,
          text,
          html,
        });
        return NextResponse.json({ ok: true }); // ✅ sent
      } catch (e) {
        lastErr = e;
        // only continue loop for auth errors; otherwise break
        if (e?.code !== "EAUTH" && e?.responseCode !== 535) break;
      }
    }

    console.error("orderEmail SMTP error:", lastErr);
    return NextResponse.json(
      {
        ok: false,
        error: lastErr?.message || "Email send failed (SMTP/auth).",
      },
      { status: 500 }
    );
  } catch (err) {
    console.error("orderEmail route error:", err);
    return NextResponse.json(
      { ok: false, error: err?.message || "Unknown error" },
      { status: 500 }
    );
  }
}

export const runtime = "nodejs";

import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

/* ---------- Helpers ---------- */
function buildTransport({ host, port, user, pass }) {
  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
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
  const to = (process.env.CONTACT_TO_EMAIL || process.env.TO_EMAIL || "support@pixelleads.store").trim();
  const apiKey = (process.env.SMTP2GO_API_KEY || "").trim();
  return { host, port, user, pass, from, to, apiKey };
}

function esc(s = "") {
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

function isEmail(s = "") {
  return /\S+@\S+\.\S+/.test(String(s).trim());
}

/* ---------- POST /api/contact ---------- */
export async function POST(req) {
  try {
    const body = await req.json().catch(() => ({}));
    const {
      name = "",
      email = "",
      phone = "",
      message = "",
      contactMethod = "email", // email | whatsapp
    } = body || {};

    if (!name.trim() || !message.trim()) {
      return NextResponse.json(
        { ok: false, error: "Missing required fields (name, message)." },
        { status: 400 }
      );
    }
    if (contactMethod === "email") {
      if (!isEmail(email)) {
        return NextResponse.json(
          { ok: false, error: "Please provide a valid email." },
          { status: 400 }
        );
      }
    } else if (contactMethod === "whatsapp") {
      if (!phone.trim()) {
        return NextResponse.json(
          { ok: false, error: "WhatsApp number required." },
          { status: 400 }
        );
      }
      if (email && !isEmail(email)) {
        return NextResponse.json(
          { ok: false, error: "If you enter an email, it must be valid." },
          { status: 400 }
        );
      }
    } else {
      if (!isEmail(email)) {
        return NextResponse.json(
          { ok: false, error: "Please provide a valid email." },
          { status: 400 }
        );
      }
    }

    const env = getSMTPEnv();
    if (!env.user || !env.pass) {
      return NextResponse.json(
        { ok: false, error: "SMTP_USER/SMTP_PASS not set." },
        { status: 500 }
      );
    }

    const subject = `Contact form — ${name}`;
    const html = `
      <div style="font-family:Inter,Arial,sans-serif;max-width:720px;padding:20px;background:#0b0f19;color:#e5e7eb;border-radius:14px">
        <h2 style="color:#072F1F;margin:0 0 14px;">New Contact Message</h2>
        <table style="width:100%;border-collapse:separate;border-spacing:0 8px">
          <tbody>
            <tr><td style="width:160px;opacity:.75">Name</td><td><b>${esc(name)}</b></td></tr>
            <tr><td style="opacity:.75">Email</td><td>${esc(email || "—")}</td></tr>
            <tr><td style="opacity:.75">Contact Method</td><td>${esc(contactMethod)}</td></tr>
            <tr><td style="opacity:.75">Phone / WhatsApp</td><td>${esc(phone || "—")}</td></tr>
            <tr><td style="vertical-align:top;opacity:.75">Message</td><td>${nl2br(esc(message))}</td></tr>
          </tbody>
        </table>
        <p style="margin-top:16px;font-size:12px;opacity:.7">Sent from the PixelLeads contact form.</p>
      </div>
    `;
    const text = stripHtml(html);

    // Prefer SMTP2GO HTTP API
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
            reply_to: isEmail(email) ? [email] : [],
          }),
        });
        const data = await resp.json();
        if (resp.ok && data?.data?.succeeded === 1) {
          return NextResponse.json({ ok: true });
        }
        // fall through if failed
      } catch {}
    }

    // SMTP fallback attempts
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
          replyTo: isEmail(email) ? email : undefined,
          subject,
          text,
          html,
        });
        return NextResponse.json({ ok: true });
      } catch (e) {
        lastErr = e;
        if (e?.code !== "EAUTH" && e?.responseCode !== 535) break;
      }
    }

    console.error("contactEmail SMTP error:", lastErr);
    return NextResponse.json(
      { ok: false, error: lastErr?.message || "Email send failed (SMTP/auth)." },
      { status: 500 }
    );
  } catch (err) {
    console.error("contactEmail route error:", err);
    return NextResponse.json(
      { ok: false, error: err?.message || "Unknown error" },
      { status: 500 }
    );
  }
}

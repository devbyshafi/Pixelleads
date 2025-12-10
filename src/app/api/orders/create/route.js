// app/api/orders/create/route.js
export const runtime = "nodejs";

import { NextResponse } from "next/server";

/**
 * ENV
 * DATABASE_URL=postgresql://... (same as Step 1)
 * MOCK_DATASETS=1           // you already have this
 * MOCK_ORDERS=1            // add this to keep orders in-memory while testing
 */

const USE_MOCK_ORDERS = String(process.env.MOCK_ORDERS ?? "1") === "1";
// If you flip MOCK_ORDERS=0, we’ll insert into Postgres.
// npm i pg  (then uncomment the import+pool below)
/*
import { Pool } from "pg";
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});
*/

// ------------------------------
// Helpers
// ------------------------------
async function readJSON(req) {
  try {
    const text = await req.text();
    if (!text) return {};
    return JSON.parse(text);
  } catch {
    return {};
  }
}

function badRequest(msg) {
  return NextResponse.json({ ok: false, error: msg || "Bad request" }, { status: 400 });
}

function formatBDT(n) {
  try {
    return new Intl.NumberFormat("en-BD", { style: "currency", currency: "BDT", maximumFractionDigits: 0 }).format(n);
  } catch {
    return `BDT ${n}`;
  }
}

function nowISO() {
  return new Date().toISOString();
}

// Fetch dataset by slug from your existing API
async function fetchDatasetBySlug(req, slug) {
  // Use same origin (important on Namecheap)
  const origin = new URL(req.url).origin;
  const url = `${origin}/api/datasets/page?slug=${encodeURIComponent(slug)}`;
  const res = await fetch(url, { cache: "no-store" }).catch(() => null);
  if (!res || !res.ok) return null;
  const json = await res.json();
  return json?.dataset || null;
}

// Minimal email check
function isEmail(s) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(s || "").trim());
}

// Mock order store (in-memory only during dev)
const __mockOrders = [];

// ------------------------------
// POST /api/orders/create
// ------------------------------
export async function POST(req) {
  try {
    const body = await readJSON(req);
    const {
      slug = "",
      name = "",
      email = "",
      company = "",
      method = "manual", // manual | card | crypto
      // You can add: coupon, note, buyer_country, vat_id later
    } = body || {};

    if (!slug || !name || !email) {
      return badRequest("Missing required fields: slug, name, email.");
    }
    if (!isEmail(email)) {
      return badRequest("Invalid email address.");
    }
    const allowedMethods = ["manual", "card", "crypto"];
    if (!allowedMethods.includes(method)) {
      return badRequest("Invalid payment method.");
    }

    // Ensure dataset exists + get price
    const dataset = await fetchDatasetBySlug(req, slug);
    if (!dataset) {
      return badRequest("Dataset not found.");
    }

    const amount = Number(dataset.price_bdtt || 0);
    if (!(amount >= 0)) {
      return badRequest("Dataset price unavailable.");
    }

    // Build order object
    const order = {
      id: "", // set below
      dataset_slug: slug,
      dataset_title: dataset.title,
      amount_bdtt: amount,
      currency: "BDT",
      buyer_name: String(name).trim(),
      buyer_email: String(email).trim(),
      buyer_company: String(company || "").trim(),
      payment_method: method,
      status: "pending", // pending | paid | failed | cancelled | refunded
      created_at: nowISO(),
      updated_at: nowISO(),
      // Optional payment instructions for manual methods
      instructions:
        method === "manual"
          ? {
              note: "Pay via Bank/bKash and reply to the confirmation email with a screenshot. We deliver within 2–12 hours.",
              bank: {
                account_name: "UnicodeIT / PixelLeads",
                account_number: "000000000", // TODO: replace
                bank_name: "Your Bank",
                branch: "Main Branch",
              },
              bkash: {
                number: "01XXXXXXXXX", // TODO: replace
                type: "Personal/Agent",
              },
            }
          : method === "crypto"
          ? {
              note: "Send USDT (TRC20) or BTC and reply to the confirmation email with the TXID.",
              usdt_trc20: "Txxxxxxxxxxxxxxxxxxxxxxxx", // TODO
              btc: "bc1qxxxxxxxxxxxxxxxxxxxxxxxxxxxx", // TODO
            }
          : null,
    };

    if (USE_MOCK_ORDERS) {
      order.id = "mock_" + (100000 + __mockOrders.length + 1);
      __mockOrders.push(order);
      return NextResponse.json({ ok: true, order });
    }

    // ---------- Real DB path (when MOCK_ORDERS=0) ----------
    // 1) Ensure table exists (run-once safety)
    /*
    await pool.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id BIGSERIAL PRIMARY KEY,
        dataset_slug TEXT NOT NULL,
        dataset_title TEXT NOT NULL,
        amount_bdtt NUMERIC(12,2) NOT NULL DEFAULT 0,
        currency TEXT NOT NULL DEFAULT 'BDT',
        buyer_name TEXT NOT NULL,
        buyer_email TEXT NOT NULL,
        buyer_company TEXT,
        payment_method TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'pending',
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
      CREATE INDEX IF NOT EXISTS idx_orders_dataset_slug ON orders(dataset_slug);
      CREATE INDEX IF NOT EXISTS idx_orders_buyer_email ON orders(buyer_email);
    `);

    const { rows } = await pool.query(
      `
        INSERT INTO orders
          (dataset_slug, dataset_title, amount_bdtt, currency, buyer_name, buyer_email, buyer_company, payment_method, status)
        VALUES
          ($1, $2, $3, 'BDT', $4, $5, $6, $7, 'pending')
        RETURNING id, dataset_slug, dataset_title, amount_bdtt, currency, buyer_name, buyer_email, buyer_company, payment_method, status, created_at, updated_at
      `,
      [order.dataset_slug, order.dataset_title, order.amount_bdtt, order.buyer_name, order.buyer_email, order.buyer_company, order.payment_method]
    );

    const row = rows[0];
    // optionally: add payment 'instructions' field to a separate table or return static instructions here
    return NextResponse.json({ ok: true, order: { ...row } });
    */

    // TEMP fallback (should not hit because USE_MOCK_ORDERS default is true)
    return NextResponse.json({ ok: false, error: "DB path not enabled. Set MOCK_ORDERS=1 or enable Postgres code." }, { status: 500 });
  } catch (err) {
    console.error("orders/create POST error:", err);
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}

// ------------------------------
// GET /api/orders/create  (health)
// ------------------------------
export async function GET() {
  return NextResponse.json({ ok: true, route: "/api/orders/create", method: "POST" });
}

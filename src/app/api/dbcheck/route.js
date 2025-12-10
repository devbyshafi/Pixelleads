// app/api/dbcheck/route.js
export const runtime = "nodejs";
import { NextResponse } from "next/server";
import { Pool } from "pg";

export async function GET() {
  try {
    const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
    });

    const { rows } = await pool.query("SELECT NOW() as now");
    await pool.end();

    return NextResponse.json({
      ok: true,
      connected: true,
      time: rows[0].now,
    });
  } catch (err) {
    console.error("DB check failed:", err);
    return NextResponse.json({
      ok: false,
      connected: false,
      error: err.message,
    });
  }
}

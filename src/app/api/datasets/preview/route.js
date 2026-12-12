import { NextResponse } from "next/server";
import { getPublishedDatasetBySlug } from "@/server/catalog/service.mjs";

export async function GET(request) {
  const slug = new URL(request.url).searchParams.get("slug")?.trim();
  if (!slug) return NextResponse.json({ ok: false, error: "Missing slug." }, { status: 400 });
  try {
    const dataset = await getPublishedDatasetBySlug(slug);
    const { columns = [], rows = [] } = dataset?.preview || {};
    return NextResponse.json({ columns, rows, tooBig: false, message: rows.length ? undefined : "Sample not available." });
  } catch {
    return NextResponse.json({ error: "Could not load sample." }, { status: 500 });
  }
}

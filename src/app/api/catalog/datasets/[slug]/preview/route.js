import { NextResponse } from "next/server";
import { getPublishedDatasetBySlug } from "@/server/catalog/service.mjs";

export async function GET(_request, context) {
  const { slug } = await context.params;
  try {
    const dataset = await getPublishedDatasetBySlug(slug);
    if (!dataset?.preview?.rows.length) {
      return NextResponse.json({ ok: false, error: "Sample not available." }, { status: 404 });
    }
    return NextResponse.json({ ok: true, preview: dataset.preview });
  } catch {
    return NextResponse.json({ ok: false, error: "Could not load sample." }, { status: 500 });
  }
}

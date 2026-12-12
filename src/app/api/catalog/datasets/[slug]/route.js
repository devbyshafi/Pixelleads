import { NextResponse } from "next/server";

import { getPublishedDatasetBySlug } from "@/server/catalog/service.mjs";
import { logError } from "@/server/logging.mjs";

export async function GET(_request, context) {
  try {
    const params = await context.params;
    const dataset = await getPublishedDatasetBySlug(params.slug);

    if (!dataset) {
      return NextResponse.json(
        { ok: false, error: "Dataset not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, dataset });
  } catch (error) {
    logError("catalog.dataset.failed", error);
    return NextResponse.json(
      { ok: false, error: "Could not load dataset." },
      { status: 500 }
    );
  }
}

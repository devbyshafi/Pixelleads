import { NextResponse } from "next/server";

import { listPublishedDatasets } from "@/server/catalog/service.mjs";
import { logError } from "@/server/logging.mjs";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q") || "";
    const limit = Number(searchParams.get("limit") || "24");
    const datasets = await listPublishedDatasets({ query, limit });

    return NextResponse.json({
      ok: true,
      datasets,
    });
  } catch (error) {
    logError("catalog.datasets.failed", error);
    return NextResponse.json(
      { ok: false, error: "Could not load datasets." },
      { status: 500 }
    );
  }
}

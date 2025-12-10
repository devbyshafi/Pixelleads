import { NextResponse } from "next/server";
import { getDatasetFiles } from "@/lib/datasets";

export async function GET() {
  try {
    const data = await getDatasetFiles();
    return NextResponse.json(data);
  } catch (err) {
    console.error("Failed to load datasets", err);
    return NextResponse.json(
      { error: "Failed to load datasets" },
      { status: 500 }
    );
  }
}

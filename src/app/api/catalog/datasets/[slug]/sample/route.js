import { NextResponse } from "next/server";
import ExcelJS from "exceljs";

import { getPublishedDatasetBySlug } from "@/server/catalog/service.mjs";

async function buildProtectedSampleWorkbook({ columns, rows }) {
  const outputColumns = columns;
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Sample");

  worksheet.addRow(outputColumns);

  for (const row of rows) {
    worksheet.addRow(columns.map((column) => row[column] || ""));
  }

  worksheet.getRow(1).font = { bold: true };
  worksheet.columns = outputColumns.map((column) => ({
    key: column,
    width: Math.max(16, Math.min(42, String(column).length + 4)),
  }));

  return workbook.xlsx.writeBuffer();
}

export async function GET(_request, context) {
  try {
    const params = await context.params;
    const dataset = await getPublishedDatasetBySlug(params.slug);
    const preview = dataset?.preview;
    const columns = Array.isArray(preview?.columns) ? preview.columns : [];
    const rows = Array.isArray(preview?.rows) ? preview.rows : [];

    if (!dataset || columns.length === 0 || rows.length === 0) {
      return NextResponse.json(
        { ok: false, error: "Sample not available." },
        { status: 404 }
      );
    }

    const buffer = await buildProtectedSampleWorkbook({ columns, rows });

    return new NextResponse(buffer, {
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Length": String(buffer.length),
        "Content-Disposition": `attachment; filename="Sample_${dataset.slug}.xlsx"`,
        "Cache-Control": "no-store, max-age=0",
      },
    });
  } catch (error) {
    console.error("Sample preparation error:", error);
    return NextResponse.json(
      { ok: false, error: "Sample preparation failed." },
      { status: 500 }
    );
  }
}

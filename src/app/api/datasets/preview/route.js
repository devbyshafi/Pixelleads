// app/api/datasets/preview/route.js
import fs from "fs";
import path from "path";
import ExcelJS from "exceljs";

const SAMPLE_DIR = path.join(process.cwd(), "public", "uploads", "sample");

// Very simple in-memory cache for previews (per dev/prod process)
const previewCache = new Map(); // key: slug, value: { columns, rows }

function slugFromFilename(fileName) {
  const withoutExt = fileName.replace(/\.[^/.]+$/, "");
  return withoutExt
    .replace(/-sample$/i, "")
    .replace(/_sample$/i, "")
    .toLowerCase();
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = (searchParams.get("slug") || "").toLowerCase().trim();

    if (!slug) {
      return new Response(
        JSON.stringify({ error: "Missing slug query parameter" }),
        { status: 400 }
      );
    }

    // ✅ Return from cache if already parsed
    if (previewCache.has(slug)) {
      return new Response(JSON.stringify(previewCache.get(slug)), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    let files = [];
    try {
      files = await fs.promises.readdir(SAMPLE_DIR);
    } catch {
      return new Response(JSON.stringify({ error: "Sample folder not found" }), {
        status: 500,
      });
    }

    const valid = files.filter((f) => /\.(xlsx?|csv)$/i.test(f));

    let match = null;
    for (const fileName of valid) {
      const baseSlug = slugFromFilename(fileName);
      if (baseSlug === slug) {
        match = fileName;
        break;
      }
    }

    if (!match) {
      return new Response(JSON.stringify({ error: "File not found for slug" }), {
        status: 404,
      });
    }

    const filePath = path.join(SAMPLE_DIR, match);

    // ✅ Optional: skip preview if file is too large (e.g. > 30 MB)
    const stat = await fs.promises.stat(filePath);
    const maxBytes = 30 * 1024 * 1024; 
    if (stat.size > maxBytes) {
      const payload = {
        columns: [],
        rows: [],
        tooBig: true,
        message:
          "Preview disabled for large files. Please download the sample to inspect structure.",
      };
      previewCache.set(slug, payload);
      return new Response(JSON.stringify(payload), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    const ext = match.toLowerCase().split(".").pop();

    let columns = [];
    let rows = [];
    const maxRows = 20;

    if (ext === "xlsx" || ext === "xls") {
      // Excel preview via exceljs
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.readFile(filePath);
      const sheet = workbook.worksheets[0];
      if (sheet) {
        const headerRow = sheet.getRow(1);
        const headers = headerRow.values
          .slice(1)
          .map((h) => (typeof h === "string" ? h : String(h || "").trim()))
          .filter((h) => h !== "");

        columns = headers;

        for (let r = 2; r <= sheet.rowCount && rows.length < maxRows; r++) {
          const row = sheet.getRow(r);
          const obj = {};
          headers.forEach((h, idx) => {
            obj[h] = row.values[idx + 1] ?? "";
          });
          if (
            Object.values(obj).some(
              (val) => val !== "" && val !== null && val !== undefined
            )
          ) {
            rows.push(obj);
          }
        }
      }
    } else if (ext === "csv") {
      // Simple CSV preview
      const raw = await fs.promises.readFile(filePath, "utf8");
      const lines = raw.split(/\r?\n/).filter((l) => l.trim() !== "");
      if (lines.length > 0) {
        const headerLine = lines[0];
        const headers = headerLine.split(",").map((h) => h.trim());
        columns = headers;

        for (
          let i = 1;
          i < lines.length && rows.length < maxRows;
          i++
        ) {
          const parts = lines[i].split(",");
          const obj = {};
          headers.forEach((h, idx) => {
            obj[h] = parts[idx] !== undefined ? parts[idx].trim() : "";
          });
          if (
            Object.values(obj).some(
              (val) => val !== "" && val !== null && val !== undefined
            )
          ) {
            rows.push(obj);
          }
        }
      }
    }

    const payload = { columns, rows, tooBig: false };
    previewCache.set(slug, payload); // ✅ Cache it

    return new Response(JSON.stringify(payload), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Preview API error:", err);
    return new Response(JSON.stringify({ error: "Internal error" }), {
      status: 500,
    });
  }
}

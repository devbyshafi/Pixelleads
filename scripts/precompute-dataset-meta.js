#!/usr/bin/env node
/**
 * Precompute row/column counts and file sizes for dataset samples.
 * Updates src/lib/datasets.js DATASET_META entries (creates if missing).
 */

const fs = require("fs");
const path = require("path");
const readline = require("readline");
const ExcelJS = require("exceljs");

const PROJECT_ROOT = path.join(__dirname, "..");
const SAMPLE_DIR = path.join(PROJECT_ROOT, "public", "uploads", "sample");
const DATASETS_JS = path.join(PROJECT_ROOT, "src", "lib", "datasets.js");

async function prompt(question) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) =>
    rl.question(question, (ans) => {
      rl.close();
      resolve(ans.trim());
    })
  );
}

function slugFromFilename(fileName) {
  return fileName
    .replace(/\.[^/.]+$/, "")
    .replace(/-sample$/i, "")
    .replace(/_sample$/i, "")
    .toLowerCase();
}

async function readFileCounts(filePath) {
  const ext = path.extname(filePath).toLowerCase();

  if (ext === ".csv") {
    const text = await fs.promises.readFile(filePath, "utf-8");
    const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
    const header = lines[0] || "";
    return {
      rows: Math.max(lines.length - 1, 0),
      columns: header ? header.split(",").length : null,
    };
  }

  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(filePath);
  const ws = wb.worksheets[0];
  return {
    rows: ws?.rowCount ?? null,
    columns: ws?.columnCount ?? null,
  };
}

function parseDatasetsJs(raw) {
  // crude extraction of DATASET_META object literal
  const start = raw.indexOf("const DATASET_META = {");
  if (start === -1) return null;
  const open = raw.indexOf("{", start);
  let depth = 0;
  for (let i = open; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === "{") depth++;
    if (ch === "}") depth--;
    if (depth === 0) {
      const end = i;
      return { start, end, objectText: raw.slice(open, end + 1) };
    }
  }
  return null;
}

async function main() {
  const answer = await prompt(
    "This will update rowCount/columnCount in src/lib/datasets.js. Continue? (y/N) "
  );
  if (!/^y(es)?$/i.test(answer)) {
    console.log("Aborted.");
    return;
  }

  const files = await fs.promises.readdir(SAMPLE_DIR);
const valid = files.filter((f) => /\.(xlsx|csv)$/i.test(f)); // skip legacy .xls (often unreadable)

  const metaBySlug = {};

  for (const file of valid) {
    const slug = slugFromFilename(file);
    const filePath = path.join(SAMPLE_DIR, file);
    const stats = await fs.promises.stat(filePath);
    let counts = { rows: null, columns: null };
    try {
      counts = await readFileCounts(filePath);
    } catch (err) {
      console.warn(`Could not parse ${file}: ${err.message}`);
    }
    metaBySlug[slug] = {
      fileName: file,
      fileSize: stats.size,
      rowCount: counts.rows,
      columnCount: counts.columns,
    };

    // Log progress so long runs show activity
    console.log(
      `${file} -> rows=${counts.rows ?? "?"}, cols=${counts.columns ?? "?"}`
    );
  }

  const raw = await fs.promises.readFile(DATASETS_JS, "utf-8");
  const parsed = parseDatasetsJs(raw);
  if (!parsed) {
    console.error("Could not locate DATASET_META in src/lib/datasets.js");
    process.exit(1);
  }

  const obj = eval("(" + parsed.objectText + ")");

  for (const [slug, info] of Object.entries(metaBySlug)) {
    obj[slug] = {
      ...(obj[slug] || {}),
      rowCount: info.rowCount,
      columnCount: info.columnCount,
      fileSize: info.fileSize,
      fileName: info.fileName,
    };
  }

  const pretty = JSON.stringify(obj, null, 2);
  const updated =
    raw.slice(0, parsed.start) +
    "const DATASET_META = " +
    pretty +
    ";\n\n" +
    raw.slice(parsed.end + 1);

  await fs.promises.writeFile(DATASETS_JS, updated, "utf-8");
  console.log("Updated rowCount/columnCount in src/lib/datasets.js for:", Object.keys(metaBySlug).length, "datasets");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

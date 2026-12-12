import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

import ExcelJS from "exceljs";

import { publishDataset, slugifyDataset } from "../src/server/catalog/mutations.mjs";
import { rebuildDatasetPreview } from "../src/server/catalog/preview.mjs";
import {
  getDatasetPricing,
  isCryptoDataset,
  isPremiumDataset,
} from "../src/lib/dataset-pricing.js";
import prisma from "../src/server/prisma.mjs";
import { resolveAbsoluteStoragePath, saveBuffer } from "../src/server/storage/local-storage.mjs";

const DEFAULT_MANIFEST = "/tmp/pixelleads-dataset-import-manifest.json";
const XLSX_MIME = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

function parseArgs(argv) {
  const options = { apply: false, publish: false, manifest: DEFAULT_MANIFEST, directory: "" };
  for (let index = 0; index < argv.length; index += 1) {
    const value = argv[index];
    if (value === "--apply") options.apply = true;
    else if (value === "--publish") options.publish = true;
    else if (value === "--dir") options.directory = path.resolve(argv[++index] || "");
    else if (value === "--manifest") options.manifest = path.resolve(argv[++index] || DEFAULT_MANIFEST);
    else throw new Error(`Unknown argument: ${value}`);
  }
  if (!options.directory) throw new Error("--dir is required.");
  return options;
}

function fileSha256(buffer) {
  return crypto.createHash("sha256").update(buffer).digest("hex");
}

function normalizeCell(value) {
  if (value == null) return "";
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "object") {
    if (Array.isArray(value.richText)) return value.richText.map((entry) => entry.text || "").join("");
    if ("result" in value) return normalizeCell(value.result);
    if ("text" in value) return normalizeCell(value.text);
    if ("hyperlink" in value) return normalizeCell(value.text || value.hyperlink);
  }
  return String(value).trim();
}

async function inspectWorkbook(filePath) {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(filePath);
  const hash = crypto.createHash("sha256");
  let rowCount = 0;
  let columnCount = 0;

  for (const worksheet of workbook.worksheets) {
    hash.update(`sheet:${worksheet.name}\n`);
    for (let rowIndex = 1; rowIndex <= worksheet.rowCount; rowIndex += 1) {
      const values = worksheet.getRow(rowIndex).values.slice(1).map(normalizeCell);
      while (values.length && values.at(-1) === "") values.pop();
      if (values.some(Boolean)) {
        hash.update(`${JSON.stringify(values)}\n`);
        if (rowIndex > 1) rowCount += 1;
        columnCount = Math.max(columnCount, values.length);
      }
    }
  }

  return {
    contentFingerprint: hash.digest("hex"),
    rowCount,
    columnCount,
    sheetCount: workbook.worksheets.length,
    valid: rowCount > 0 && columnCount > 0,
  };
}

function cleanTitle(filename) {
  let title = filename.replace(/\.xlsx$/i, "").trim();
  title = title.replace(/\s*\(\d+\)\s*$/i, "");
  title = title.replace(/(?:[\s_-]*\d+[kK]?)[\s_-]*$/i, "");
  title = title.replace(/[\s_-]+$/g, "").replace(/\s+/g, " ").trim();

  const exact = {
    "Australia Icloud": "Australia iCloud",
    "Canada crypto": "Canada Crypto",
    "Germany Old age": "Germany Old Age",
    Hongkong: "Hong Kong",
    "Indian lives in USA": "Indian Lives in USA",
    "Spain bank caixa": "Spain Bank Caixa",
    "Spain crypto": "Spain Crypto",
    Swiss: "Switzerland",
    "USA T-mobile": "USA T-Mobile",
    USAFashion: "USA Fashion",
    "Austria Crypto": "Austria Crypto",
  };
  return exact[title] || title.replace(/\bcrypto\b/gi, "Crypto");
}

function canonicalKey(title) {
  const withoutSuffix = String(title || "").replace(/-\d{2}$/i, "").trim();
  const aliases = {
    hongkong: "hong kong",
    swiss: "switzerland",
    uae: "united arab emirates",
    uk: "united kingdom",
  };
  const normalized = withoutSuffix.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  return aliases[normalized] || normalized;
}

function allocateTitle(baseTitle, reservedTitles) {
  const key = canonicalKey(baseTitle);
  const matches = reservedTitles.filter((title) => canonicalKey(title) === key);
  if (matches.length === 0) return baseTitle;

  let highest = 1;
  for (const title of matches) {
    const suffix = title.match(/-(\d{2})$/)?.[1];
    if (suffix) highest = Math.max(highest, Number(suffix));
  }
  return `${baseTitle}-${String(highest + 1).padStart(2, "0")}`;
}

async function findContentDuplicate({ baseTitle, contentFingerprint, datasets }) {
  const key = canonicalKey(baseTitle);
  const candidates = datasets.filter((dataset) => canonicalKey(dataset.title) === key);

  for (const dataset of candidates) {
    const files = [dataset.currentVersion?.sampleFile, dataset.currentVersion?.sourceFile].filter(Boolean);
    for (const file of files) {
      if (file.metadata?.contentFingerprint === contentFingerprint) return dataset;
      if (!/\.xlsx$/i.test(file.originalName || "")) continue;
      try {
        const inspection = await inspectWorkbook(resolveAbsoluteStoragePath(file.storagePath));
        if (inspection.contentFingerprint === contentFingerprint) return dataset;
      } catch {
        // A missing legacy file should not block an otherwise valid import.
      }
    }
  }
  return null;
}

async function createSampleDataset({ title, fileName, buffer, inspection, createdById, publish, pricingGroup, tags, amount }) {
  const saved = await saveBuffer({ bucket: "samples", filename: fileName, buffer });

  const result = await prisma.$transaction(async (tx) => {
    const sampleFile = await tx.storedFile.create({
      data: {
        kind: "DATASET_SAMPLE",
        storagePath: saved.storagePath,
        originalName: fileName,
        mimeType: XLSX_MIME,
        sizeBytes: saved.sizeBytes,
        checksumSha256: saved.checksumSha256,
        metadata: {
          contentFingerprint: inspection.contentFingerprint,
          importRole: "PUBLIC_SAMPLE",
        },
        createdById,
      },
    });
    const dataset = await tx.dataset.create({
      data: {
        title,
        slug: slugifyDataset(title),
        subtitle: "Verified sample available. Full database is prepared after payment verification.",
        description: `${title} sample dataset for preview and requirements review. Full delivery is completed manually after payment verification.`,
        tags,
        pricingGroup,
        status: "PROCESSING",
        createdById,
      },
    });
    const version = await tx.datasetVersion.create({
      data: {
        datasetId: dataset.id,
        version: 1,
        sourceFileId: null,
        sampleFileId: sampleFile.id,
        previewStatus: "PENDING",
        checksumSha256: saved.checksumSha256,
        metadata: {
          fulfillmentMode: "MANUAL_SOURCE_REQUIRED",
          sampleContentFingerprint: inspection.contentFingerprint,
        },
      },
    });
    await tx.dataset.update({ where: { id: dataset.id }, data: { currentVersionId: version.id } });
    await tx.price.create({
      data: { datasetId: dataset.id, amount, currency: "USD", isActive: true },
    });
    return { datasetId: dataset.id, versionId: version.id, slug: dataset.slug, amount };
  });

  await rebuildDatasetPreview({ versionId: result.versionId });
  if (publish) await publishDataset(result.datasetId);
  return result;
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const fileNames = fs.readdirSync(options.directory).filter((name) => /\.xlsx$/i.test(name)).sort();
  const datasets = await prisma.dataset.findMany({
    select: {
      title: true,
      slug: true,
      currentVersion: {
        select: {
          sourceFile: true,
          sampleFile: true,
        },
      },
    },
  });
  const admin = await prisma.user.findFirst({
    where: { roleAssignments: { some: { role: { in: ["OWNER", "ADMIN"] } } } },
    orderBy: { createdAt: "asc" },
    select: { id: true },
  });
  const prices = new Map((await prisma.pricingTier.findMany()).map((tier) => [tier.group, tier.amountCents[0] / 100]));
  const reservedTitles = datasets.map((dataset) => dataset.title);
  const seenHashes = new Map();
  const manifest = {
    mode: options.apply ? "apply" : "dry-run",
    publish: options.publish,
    directory: options.directory,
    generatedAt: new Date().toISOString(),
    inspected: fileNames.length,
    imported: [],
    skipped: [],
    failed: [],
  };

  for (const fileName of fileNames) {
    const filePath = path.join(options.directory, fileName);
    try {
      const buffer = fs.readFileSync(filePath);
      const checksumSha256 = fileSha256(buffer);
      if (seenHashes.has(checksumSha256)) {
        manifest.skipped.push({ file: fileName, reason: "duplicate-in-batch", duplicateOf: seenHashes.get(checksumSha256) });
        continue;
      }
      seenHashes.set(checksumSha256, fileName);

      const exact = await prisma.storedFile.findFirst({
        where: {
          checksumSha256,
          OR: [{ datasetSources: { some: {} } }, { datasetSamples: { some: {} } }],
        },
        select: { originalName: true },
      });
      if (exact) {
        manifest.skipped.push({ file: fileName, reason: "exact-existing-file", duplicateOf: exact.originalName });
        continue;
      }

      const inspection = await inspectWorkbook(filePath);
      if (!inspection.valid) {
        manifest.skipped.push({ file: fileName, reason: "empty-workbook" });
        continue;
      }

      const baseTitle = cleanTitle(fileName);
      const contentDuplicate = await findContentDuplicate({ baseTitle, contentFingerprint: inspection.contentFingerprint, datasets });
      if (contentDuplicate) {
        manifest.skipped.push({ file: fileName, reason: "matching-existing-content", duplicateOf: contentDuplicate.title });
        continue;
      }

      const title = allocateTitle(baseTitle, reservedTitles);
      reservedTitles.push(title);
      const tags = isCryptoDataset(title) ? ["crypto"] : isPremiumDataset(title) ? ["banking"] : [];
      const pricingGroup = getDatasetPricing(title, tags).type;
      const amount = prices.get(pricingGroup);
      if (!amount) throw new Error("Missing pricing for " + pricingGroup);
      const entry = {
        file: fileName,
        title,
        slug: slugifyDataset(title),
        rows: inspection.rowCount,
        columns: inspection.columnCount,
        sheets: inspection.sheetCount,
        priceUsd: amount, pricingGroup,
      };

      if (options.apply) {
        const created = await createSampleDataset({
          title,
          fileName,
          buffer,
          inspection,
          createdById: admin?.id || null,
          publish: options.publish, pricingGroup, tags, amount,
        });
        Object.assign(entry, created);
      }
      manifest.imported.push(entry);
    } catch (error) {
      manifest.failed.push({ file: fileName, reason: error.message || "Import failed" });
    }
  }

  manifest.summary = {
    inspected: manifest.inspected,
    imported: manifest.imported.length,
    skipped: manifest.skipped.length,
    failed: manifest.failed.length,
  };
  fs.writeFileSync(options.manifest, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
  console.log(JSON.stringify(manifest.summary));
  console.log(`Manifest: ${options.manifest}`);
  if (manifest.failed.length > 0) process.exitCode = 1;
}

main()
  .catch((error) => {
    console.error(error.message || error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

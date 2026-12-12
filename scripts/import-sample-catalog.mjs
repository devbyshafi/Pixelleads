#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";

import { PrismaClient } from "@prisma/client";

import { getDatasetPricing } from "../src/lib/dataset-pricing.js";
import { slugifyDataset } from "../src/server/catalog/mutations.mjs";
import { createSha256, ensureStorageLayout, saveBuffer } from "../src/server/storage/local-storage.mjs";

const prisma = new PrismaClient();
const projectRoot = process.cwd();
const sampleDir = path.join(projectRoot, "public", "uploads", "sample");
const datasetsModulePath = path.join(projectRoot, "src", "lib", "datasets.js");

function parseLegacyMeta(raw) {
  const marker = "const DATASET_META =";
  const start = raw.indexOf(marker);
  if (start === -1) {
    return {};
  }

  const open = raw.indexOf("{", start);
  let depth = 0;
  for (let index = open; index < raw.length; index += 1) {
    const char = raw[index];
    if (char === "{") depth += 1;
    if (char === "}") depth -= 1;
    if (depth === 0) {
      const objectText = raw.slice(open, index + 1);
      return Function(`"use strict"; return (${objectText});`)();
    }
  }

  return {};
}

async function main() {
  await ensureStorageLayout();
  const rawMeta = await fs.promises.readFile(datasetsModulePath, "utf8");
  const legacyMeta = parseLegacyMeta(rawMeta);
  const files = await fs.promises.readdir(sampleDir);
  const importable = files.filter((file) => /\.(xlsx?|csv)$/i.test(file));

  for (const fileName of importable) {
    const filePath = path.join(sampleDir, fileName);
    const fileBuffer = await fs.promises.readFile(filePath);
    const legacySlug = fileName
      .replace(/\.[^/.]+$/, "")
      .replace(/-sample$/i, "")
      .replace(/_sample$/i, "")
      .toLowerCase();
    const slug = slugifyDataset(legacySlug);
    const meta = legacyMeta[legacySlug] || legacyMeta[slug] || {};

    const existing = await prisma.dataset.findUnique({
      where: { slug },
      select: { id: true },
    });

    if (existing) {
      continue;
    }

    const saved = await saveBuffer({
      bucket: "samples",
      filename: fileName,
      buffer: fileBuffer,
    });

    const storedFile = await prisma.storedFile.create({
      data: {
        kind: "DATASET_SOURCE",
        storagePath: saved.storagePath,
        originalName: fileName,
        mimeType: fileName.toLowerCase().endsWith(".csv")
          ? "text/csv"
          : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        sizeBytes: saved.sizeBytes,
        checksumSha256: saved.checksumSha256 || createSha256(fileBuffer),
      },
    });

    const title = meta.title || fileName.replace(/\.[^/.]+$/, "");
    const dataset = await prisma.dataset.create({
      data: {
        slug,
        title,
        pricingGroup: getDatasetPricing(title, meta.tags || []).type,
        subtitle: meta.subtitle || null,
        description: meta.description || null,
        tags: meta.tags || [],
        status: "PUBLISHED",
        publishedAt: new Date(),
      },
    });

    const version = await prisma.datasetVersion.create({
      data: {
        datasetId: dataset.id,
        version: 1,
        sourceFileId: storedFile.id,
        sampleFileId: storedFile.id,
        previewStatus: meta.rowCount || meta.columnCount ? "READY" : "PENDING",
        rowCount: meta.rowCount ?? null,
        columnCount: meta.columnCount ?? null,
      },
    });

    await prisma.dataset.update({
      where: { id: dataset.id },
      data: {
        currentVersionId: version.id,
      },
    });

    if (typeof meta.priceAmount === "number") {
      await prisma.price.create({
        data: {
          datasetId: dataset.id,
          amount: meta.priceAmount,
          currency: meta.currency || "USD",
          isActive: true,
        },
      });
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });

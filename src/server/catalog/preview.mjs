import fs from "node:fs";
import path from "node:path";

import ExcelJS from "exceljs";

import prisma from "../prisma.mjs";
import { resolveAbsoluteStoragePath, writeJson } from "../storage/local-storage.mjs";

const SUPPORTED_PREVIEW_EXTENSIONS = new Set([".csv", ".xlsx"]);

function normalizeCell(value) {
  if (value == null) {
    return "";
  }

  if (typeof value === "object") {
    if ("text" in value && typeof value.text === "string") {
      return value.text;
    }
    if ("result" in value) {
      return String(value.result ?? "");
    }
  }

  return String(value);
}

export async function buildExcelPreview(filePath) {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(filePath);
  const worksheet = workbook.worksheets[0];
  const headerValues = worksheet?.getRow(1)?.values?.slice(1) || [];
  const columns = headerValues.map(normalizeCell).filter(Boolean);

  const allDataRows = [];
  const totalRows = worksheet?.rowCount || 0;

  for (let rowIndex = 2; rowIndex <= totalRows; rowIndex += 1) {
    const row = worksheet.getRow(rowIndex);
    const values = {};
    columns.forEach((column, index) => {
      values[column] = normalizeCell(row.values[index + 1]);
    });

    if (Object.values(values).some(Boolean)) {
      allDataRows.push(values);
    }
  }

  // SHUFFLE AND PICK 50
  const shuffled = allDataRows.sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, 50);

  return {
    columns,
    rows: selected,
    rowCount: totalRows > 0 ? totalRows - 1 : 0,
    columnCount: columns.length,
    sheetCount: workbook.worksheets.length,
    sheetName: worksheet?.name || null,
  };
}

export async function buildCsvPreview(filePath) {
  const raw = await fs.promises.readFile(filePath, "utf8");
  const lines = raw.split(/\r?\n/).filter((line) => line.trim().length > 0);
  const columns = (lines[0] || "").split(",").map((column) => column.trim()).filter(Boolean);

  const allDataRows = [];
  for (let lineIndex = 1; lineIndex < lines.length; lineIndex += 1) {
    const parts = lines[lineIndex].split(",");
    const values = {};
    columns.forEach((column, index) => {
      values[column] = (parts[index] || "").trim();
    });

    if (Object.values(values).some(Boolean)) {
      allDataRows.push(values);
    }
  }

  const shuffled = allDataRows.sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, 50);

  return {
    columns,
    rows: selected,
    rowCount: Math.max(lines.length - 1, 0),
    columnCount: columns.length,
    sheetCount: 1,
    sheetName: "Sheet1",
  };
}

function getPreviewBuilderExtension(fileName) {
  return path.extname(fileName || "").toLowerCase();
}

export function canBuildPreviewForFile(fileName) {
  return SUPPORTED_PREVIEW_EXTENSIONS.has(getPreviewBuilderExtension(fileName));
}

function isUsablePreviewSource(fileRecord) {
  return Boolean(
    fileRecord?.originalName &&
      fileRecord.sizeBytes > 0 &&
      canBuildPreviewForFile(fileRecord.originalName)
  );
}

function selectPreviewSourceFile(version) {
  if (isUsablePreviewSource(version.sampleFile)) {
    return version.sampleFile;
  }

  if (isUsablePreviewSource(version.sourceFile)) {
    return version.sourceFile;
  }

  return version.sampleFile || version.sourceFile || null;
}

export async function rebuildDatasetPreview({ versionId }) {
  const version = await prisma.datasetVersion.findUnique({
    where: { id: versionId },
    include: {
      dataset: true,
      sourceFile: true,
      sampleFile: true,
      previews: {
        orderBy: { createdAt: "desc" },
        take: 1,
      },
    },
  });

  if (!version) {
    throw new Error("Dataset version not found.");
  }

  const fileRecord = selectPreviewSourceFile(version);
  if (!fileRecord) {
    throw new Error("Dataset version does not have a source file.");
  }

  const filePath = resolveAbsoluteStoragePath(fileRecord.storagePath);
  const ext = getPreviewBuilderExtension(fileRecord.originalName);

  if (!canBuildPreviewForFile(fileRecord.originalName)) {
    const previewError = `Preview generation is not supported for ${ext || "this file type"}.`;
    await prisma.datasetVersion.update({
      where: { id: version.id },
      data: {
        previewStatus: "FAILED",
        previewError,
      },
    });
    throw new Error(previewError);
  }

  const preview =
    ext === ".csv" ? await buildCsvPreview(filePath) : await buildExcelPreview(filePath);

  const savedPreview = await writeJson(
    "previews",
    `${version.dataset.slug}-v${version.version}-preview.json`,
    preview
  );

  const previewFile =
    version.previews[0]?.previewFileId
      ? await prisma.storedFile.update({
          where: { id: version.previews[0].previewFileId },
          data: {
            storagePath: savedPreview.storagePath,
            originalName: `${version.dataset.slug}-preview.json`,
            mimeType: "application/json",
            sizeBytes: savedPreview.sizeBytes,
            checksumSha256: savedPreview.checksumSha256,
          },
        })
      : await prisma.storedFile.create({
          data: {
            kind: "DATASET_PREVIEW",
            storagePath: savedPreview.storagePath,
            originalName: `${version.dataset.slug}-preview.json`,
            mimeType: "application/json",
            sizeBytes: savedPreview.sizeBytes,
            checksumSha256: savedPreview.checksumSha256,
          },
        });

  if (version.previews[0]) {
    await prisma.datasetPreview.update({
      where: { id: version.previews[0].id },
      data: {
        previewFileId: previewFile.id,
        columns: preview.columns,
        rows: preview.rows,
        rowCount: preview.rowCount,
        columnCount: preview.columnCount,
        sheetName: preview.sheetName,
        status: "READY",
        error: null,
        readyAt: new Date(),
      },
    });
  } else {
    await prisma.datasetPreview.create({
      data: {
        datasetVersionId: version.id,
        previewFileId: previewFile.id,
        columns: preview.columns,
        rows: preview.rows,
        rowCount: preview.rowCount,
        columnCount: preview.columnCount,
        sheetName: preview.sheetName,
        status: "READY",
        readyAt: new Date(),
      },
    });
  }

  await prisma.datasetVersion.update({
    where: { id: version.id },
    data: {
      checksumSha256: version.sourceFile?.checksumSha256 || fileRecord.checksumSha256,
      rowCount: preview.rowCount,
      columnCount: preview.columnCount,
      sheetCount: preview.sheetCount,
      previewStatus: "READY",
      previewError: null,
    },
  });
}

export async function ensureDatasetPreview({ versionId }) {
  const version = await prisma.datasetVersion.findUnique({
    where: { id: versionId },
    include: {
      sourceFile: true,
      sampleFile: true,
      previews: {
        orderBy: { createdAt: "desc" },
        take: 1,
      },
    },
  });

  if (!version) {
    throw new Error("Dataset version not found.");
  }

  const existingPreview = version.previews[0];
  if (existingPreview?.status === "READY") {
    return existingPreview;
  }

  const fileRecord = selectPreviewSourceFile(version);
  if (!fileRecord) {
    throw new Error("Dataset version does not have a previewable source or sample file.");
  }

  if (!canBuildPreviewForFile(fileRecord.originalName)) {
    const previewError = `Preview generation is not supported for ${getPreviewBuilderExtension(fileRecord.originalName) || "this"} file type.`;
    await prisma.datasetVersion.update({
      where: { id: version.id },
      data: {
        previewStatus: "FAILED",
        previewError,
      },
    });
    throw new Error(previewError);
  }

  await rebuildDatasetPreview({ versionId });

  const refreshed = await prisma.datasetPreview.findFirst({
    where: {
      datasetVersionId: versionId,
    },
    orderBy: { createdAt: "desc" },
  });

  if (!refreshed) {
    throw new Error("Preview could not be generated.");
  }

  return refreshed;
}

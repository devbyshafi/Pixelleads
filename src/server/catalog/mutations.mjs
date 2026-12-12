import { slugifyDataset } from "../../lib/admin-catalog.mjs";
import { getDatasetPricing } from "../../lib/dataset-pricing.js";
import { writeAuditLog } from "../audit.mjs";
import { hasFullSource } from "./delivery.mjs";
import { getQueue, QUEUE_NAMES } from "../queue.mjs";
import prisma from "../prisma.mjs";
import { saveBuffer } from "../storage/local-storage.mjs";

export { slugifyDataset };

export class DatasetExists extends Error {
  constructor(dataset) {
    super("A dataset already uses this slug. Choose another slug to create a separate listing.");
    this.existing = {
      id: dataset.id, updatedAt: dataset.updatedAt, slug: dataset.slug,
      name: dataset.displayName || dataset.title, version: dataset.versions[0]?.version,
    };
  }
}

export async function createStoredFileRecord({ bucket, file, createdById, kind, db = prisma }) {
  const buffer = Buffer.from(await file.arrayBuffer());
  const saved = await saveBuffer({
    bucket,
    filename: file.name,
    buffer,
  });

  return db.storedFile.create({
    data: {
      kind,
      storagePath: saved.storagePath,
      originalName: file.name,
      mimeType: file.type || "application/octet-stream",
      sizeBytes: saved.sizeBytes,
      checksumSha256: saved.checksumSha256,
      createdById,
    },
  });
}

export async function createOrUpdateDatasetUpload({
  title,
  slug,
  subtitle,
  description,
  replaceId,
  replaceUpdatedAt,
  sourceFile,
  sampleFile,
  createdById,
}) {
  if (!sourceFile && !sampleFile) throw new Error("A sample or source file is required.");
  const normalizedSlug = slugifyDataset(slug || title);
  if (!normalizedSlug) throw new Error("Enter a slug with letters or numbers.");
  const existing = await prisma.dataset.findUnique({
    where: { slug: normalizedSlug },
    include: {
      versions: {
        orderBy: { version: "desc" },
        take: 1,
      },
    },
  });

  if (existing && (existing.id !== replaceId || existing.updatedAt.toISOString() !== replaceUpdatedAt)) {
    throw new DatasetExists(existing);
  }
  if (!existing && replaceId) throw new Error("This listing has changed. Review the catalog before uploading.");
  const pricingGroup = existing?.pricingGroup || getDatasetPricing(existing?.title || title, existing?.tags || []).type;

  const [storedSource, storedSample] = await Promise.all([
    sourceFile ? createStoredFileRecord({
      bucket: "datasets",
      file: sourceFile,
      createdById,
      kind: "DATASET_SOURCE",
    }) : null,
    sampleFile
      ? createStoredFileRecord({
          bucket: "samples",
          file: sampleFile,
          createdById,
          kind: "DATASET_SAMPLE",
        })
      : Promise.resolve(null),
  ]);

  const nextVersionNumber = (existing?.versions?.[0]?.version || 0) + 1;

  const dataset = await prisma.$transaction(async (tx) => {
    const baseDataset =
      existing ||
      (await tx.dataset.create({
        data: {
          slug: normalizedSlug,
          pricingGroup,
          title,
          subtitle: subtitle || null,
          description: description || null,
          status: "PROCESSING",
          createdById,
        },
      }));

    const version = await tx.datasetVersion.create({
      data: {
        datasetId: baseDataset.id,
        version: nextVersionNumber,
        sourceFileId: storedSource?.id || null,
        sampleFileId: storedSample?.id || null,
        previewStatus: "PENDING",
      },
    });

    await tx.dataset.update({
      where: { id: baseDataset.id, updatedAt: baseDataset.updatedAt },
      data: {
        pricingGroup,
        verifiedAt: null,
        status: "PROCESSING",
        currentVersionId: version.id,
      },
    });
    await writeAuditLog({
      db: tx, actorUserId: createdById, action: existing ? "admin.dataset.version" : "admin.dataset.created",
      entityType: "Dataset", entityId: baseDataset.id,
      metadata: { version: nextVersionNumber, versionId: version.id, pricingGroup },
    });

    return {
      datasetId: baseDataset.id,
      versionId: version.id,
      slug: baseDataset.slug,
    };
  });

  try {
    await getQueue(QUEUE_NAMES.DATASET_PROCESSING).add("dataset.preview.build", {
      datasetId: dataset.datasetId,
      versionId: dataset.versionId,
    });
    return { ...dataset, queued: true };
  } catch {
    // The version has committed. Offer the existing rebuild action instead of a duplicate upload.
    return { ...dataset, queued: false };
  }
}

export async function publishDataset(datasetId, actorUserId = null) {
  const dataset = await prisma.dataset.findUnique({
    where: { id: datasetId },
    include: {
      currentVersion: true,
    },
  });

  if (!dataset?.currentVersion) {
    throw new Error("Dataset has no current version to publish.");
  }

  return prisma.$transaction(async (tx) => {
    const publishedAt = new Date();
    const published = await tx.dataset.update({
      where: { id: datasetId, currentVersionId: dataset.currentVersionId },
      data: { status: "PUBLISHED", publishedAt, currentVersion: { update: { publishedAt } } },
    });
    await writeAuditLog({
      db: tx, actorUserId, action: "admin.dataset.published", entityType: "Dataset", entityId: datasetId,
      metadata: { versionId: dataset.currentVersionId },
    });
    return published;
  });
}

export async function attachDatasetSourceFile({ datasetId, sourceFile, createdById }) {
  if (!sourceFile || typeof sourceFile === "string") {
    throw new Error("A source file is required.");
  }

  const dataset = await prisma.dataset.findUnique({
    where: { id: datasetId },
    select: {
      id: true,
      currentVersionId: true,
      currentVersion: { select: { sampleFileId: true, sourceFile: { select: { id: true, storageDriver: true } } } },
    },
  });

  if (!dataset?.currentVersionId) {
    throw new Error("Dataset does not have a current version.");
  }
  if (hasFullSource(dataset.currentVersion)) {
    throw new Error("Dataset already has a full source file.");
  }

  const storedSource = await createStoredFileRecord({
    bucket: "datasets",
    file: sourceFile,
    createdById,
    kind: "DATASET_SOURCE",
  });

  await prisma.$transaction(async (tx) => {
    await tx.datasetVersion.update({
      where: { id: dataset.currentVersionId, sourceFileId: dataset.currentVersion.sourceFile?.id ?? null },
      data: { sourceFileId: storedSource.id, checksumSha256: storedSource.checksumSha256 },
    });
    await writeAuditLog({
      db: tx, actorUserId: createdById, action: "admin.dataset.source", entityType: "Dataset", entityId: dataset.id,
      metadata: { versionId: dataset.currentVersionId, fileId: storedSource.id },
    });
  });

  return {
    datasetId: dataset.id,
    versionId: dataset.currentVersionId,
    sourceFileId: storedSource.id,
  };
}

export async function enqueuePreviewRebuild(datasetId, actorUserId = null) {
  const dataset = await prisma.dataset.findUnique({
    where: { id: datasetId },
    select: {
      id: true,
      currentVersionId: true,
    },
  });

  if (!dataset?.currentVersionId) {
    throw new Error("Dataset does not have a current version.");
  }

  await getQueue(QUEUE_NAMES.DATASET_PROCESSING).add("dataset.preview.build", {
    datasetId: dataset.id,
    versionId: dataset.currentVersionId,
    force: true,
  });
  await writeAuditLog({
    actorUserId, action: "admin.dataset.rebuild", entityType: "Dataset", entityId: dataset.id,
    metadata: { versionId: dataset.currentVersionId },
  });
}

import prisma from "../prisma.mjs";
import { saveBuffer } from "../storage/local-storage.mjs";

const IMAGE_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);

export function isServerFile(value) {
  return value && typeof value !== "string" && typeof value.arrayBuffer === "function";
}

export async function readUpload({
  file,
  allowedMimeTypes = IMAGE_TYPES,
  maxSizeBytes = 8 * 1024 * 1024,
}) {
  if (!isServerFile(file) || file.size === 0) {
    throw new Error("Missing upload file.");
  }

  const mimeType = file.type || "application/octet-stream";
  if (allowedMimeTypes && !allowedMimeTypes.has(mimeType)) {
    throw new Error("Only PNG, JPG, and WEBP images are allowed.");
  }

  if (file.size && file.size > maxSizeBytes) {
    throw new Error("Image is too large. Maximum size is 8 MB.");
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  if (buffer.length > maxSizeBytes) {
    throw new Error("Image is too large. Maximum size is 8 MB.");
  }

  return { buffer, mimeType, filename: file.name || "upload" };
}

export async function createStoredFileFromUpload(options) {
  const upload = await readUpload(options);
  return storeUpload({ ...options, upload });
}

export async function storeUpload({
  upload: { buffer, mimeType, filename },
  bucket = "attachments",
  kind = "ATTACHMENT",
  createdById = null,
  db = prisma,
}) {
  const saved = await saveBuffer({
    bucket,
    filename,
    buffer,
  });

  return db.storedFile.create({
    data: {
      kind,
      storagePath: saved.storagePath,
      originalName: filename,
      mimeType,
      sizeBytes: saved.sizeBytes,
      checksumSha256: saved.checksumSha256,
      createdById,
    },
  });
}

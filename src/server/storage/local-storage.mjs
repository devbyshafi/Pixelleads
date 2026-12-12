import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

import { appEnv, getStoragePath } from "../env.mjs";

const STORAGE_BUCKETS = {
  datasets: "datasets",
  samples: "samples",
  previews: "previews",
  exports: "exports",
  tmp: "tmp",
};

export function getStorageRoot() {
  return appEnv.storageRoot;
}

export function getBucketRoot(bucket) {
  const bucketName = STORAGE_BUCKETS[bucket] || bucket;
  return getStoragePath(bucketName);
}

export async function ensureStorageLayout() {
  await fs.promises.mkdir(getStorageRoot(), { recursive: true });
  await Promise.all(
    Object.values(STORAGE_BUCKETS).map((bucket) =>
      fs.promises.mkdir(getStoragePath(bucket), { recursive: true })
    )
  );
}

export function createSha256(buffer) {
  return crypto.createHash("sha256").update(buffer).digest("hex");
}

export async function saveBuffer({
  bucket,
  filename,
  buffer,
}) {
  await ensureStorageLayout();
  const safeName = filename.replace(/[^a-zA-Z0-9._-]/g, "-");
  const datedDir = new Date().toISOString().slice(0, 10);
  const relativePath = path.join(STORAGE_BUCKETS[bucket] || bucket, datedDir, `${crypto.randomUUID()}-${safeName}`);
  const absolutePath = path.join(getStorageRoot(), relativePath);

  await fs.promises.mkdir(path.dirname(absolutePath), { recursive: true });
  await fs.promises.writeFile(absolutePath, buffer);

  return {
    storagePath: relativePath.replace(/\\/g, "/"),
    absolutePath,
    checksumSha256: createSha256(buffer),
    sizeBytes: buffer.length,
  };
}

export async function readStoredFile(storagePath) {
  return fs.promises.readFile(path.join(getStorageRoot(), storagePath));
}

export async function writeJson(bucket, name, payload) {
  const buffer = Buffer.from(JSON.stringify(payload, null, 2), "utf8");
  return saveBuffer({ bucket, filename: name, buffer });
}

export function resolveAbsoluteStoragePath(storagePath) {
  return path.join(getStorageRoot(), storagePath);
}

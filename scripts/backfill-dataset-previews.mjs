#!/usr/bin/env node

import { PrismaClient } from "@prisma/client";

import { ensureDatasetPreview } from "../src/server/catalog/preview.mjs";

const prisma = new PrismaClient();
const TRANSIENT_ERROR_PATTERNS = [
  "Can't reach database server",
  "Server has closed the connection",
  "ConnectionReset",
  "forcibly closed by the remote host",
];

function isTransientError(error) {
  const message = String(error?.message || error || "");
  return TRANSIENT_ERROR_PATTERNS.some((pattern) => message.includes(pattern));
}

function sleep(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function ensureWithRetry(versionId, maxAttempts = 4) {
  let lastError = null;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      return await ensureDatasetPreview({ versionId });
    } catch (error) {
      lastError = error;
      if (!isTransientError(error) || attempt === maxAttempts) {
        throw error;
      }

      await sleep(attempt * 1500);
    }
  }

  throw lastError;
}

async function main() {
  const versions = await prisma.datasetVersion.findMany({
    where: {
      previews: {
        none: {},
      },
    },
    include: {
      dataset: {
        select: {
          slug: true,
        },
      },
      sourceFile: {
        select: {
          originalName: true,
        },
      },
      sampleFile: {
        select: {
          originalName: true,
        },
      },
    },
    orderBy: {
      createdAt: "asc",
    },
  });

  let successCount = 0;
  let failedCount = 0;

  for (const version of versions) {
    try {
      await ensureWithRetry(version.id);
      successCount += 1;
      console.log(`preview:ready ${version.dataset.slug} v${version.version}`);
    } catch (error) {
      failedCount += 1;
      console.log(
        `preview:failed ${version.dataset.slug} v${version.version} :: ${error.message}`
      );
    }
  }

  console.log(
    JSON.stringify(
      {
        total: versions.length,
        successCount,
        failedCount,
      },
      null,
      2
    )
  );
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

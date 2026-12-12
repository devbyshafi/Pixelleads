import { scheduleDevelopmentBackup } from "./development-backup.mjs";
import { Worker } from "bullmq";

import { rebuildDatasetPreview } from "../server/catalog/preview.mjs";
import { jobSummary, sendEmailJob } from "../server/email.mjs";
import { appEnv } from "../server/env.mjs";
import { logError, logInfo } from "../server/logging.mjs";
import { fulfillPaidOrder } from "../server/orders/service.mjs";
import prisma from "../server/prisma.mjs";
import { QUEUE_NAMES, getRedisConnection } from "../server/queue.mjs";
import { ensureStorageLayout } from "../server/storage/local-storage.mjs";

async function runWithJobTracking(queue, name, payload, handler) {
  const jobRun = await prisma.jobRun.create({
    data: {
      queue,
      name,
      status: "RUNNING",
      attempts: 1,
      payload,
      startedAt: new Date(),
    },
  });

  try {
    const result = await handler();
    await prisma.jobRun.update({
      where: { id: jobRun.id },
      data: {
        status: "COMPLETED",
        completedAt: new Date(),
      },
    });
    return result;
  } catch (error) {
    await prisma.jobRun.update({
      where: { id: jobRun.id },
      data: {
        status: "FAILED",
        completedAt: new Date(),
        errorText: queue === QUEUE_NAMES.EMAIL_DELIVERY ? "Email delivery failed." : error.message,
      },
    });
    throw error;
  }
}

await ensureStorageLayout();
const redisConnection = getRedisConnection();

new Worker(
  QUEUE_NAMES.DATASET_PROCESSING,
  async (job) =>
    runWithJobTracking(QUEUE_NAMES.DATASET_PROCESSING, job.name, job.data, async () => {
      if (job.name === "dataset.preview.build") {
        await rebuildDatasetPreview({
          versionId: job.data.versionId,
        });
        return;
      }

      throw new Error(`Unknown dataset job: ${job.name}`);
    }),
  {
    connection: redisConnection,
  }
).on("failed", (job, error) => {
  logError("worker.dataset.failed", error, { jobId: job?.id, name: job?.name });
});

new Worker(
  QUEUE_NAMES.STRIPE_FULFILLMENT,
  async (job) =>
    runWithJobTracking(QUEUE_NAMES.STRIPE_FULFILLMENT, job.name, job.data, async () => {
      if (job.name === "order.fulfill") {
        await fulfillPaidOrder(job.data.orderId);
        return;
      }

      throw new Error(`Unknown fulfillment job: ${job.name}`);
    }),
  {
    connection: redisConnection,
  }
).on("failed", (job, error) => {
  logError("worker.fulfillment.failed", error, { jobId: job?.id, name: job?.name });
});

new Worker(
  QUEUE_NAMES.EMAIL_DELIVERY,
  async (job) =>
    runWithJobTracking(QUEUE_NAMES.EMAIL_DELIVERY, job.name, jobSummary(job.data), async () => {
      if (job.name === "email.send") {
        await sendEmailJob(job.data);
        return;
      }

      throw new Error(`Unknown email job: ${job.name}`);
    }),
  {
    connection: redisConnection,
  }
).on("failed", (job) => {
  logError("worker.email.failed", new Error("Email delivery failed."), { jobId: job?.id, name: job?.name });
});

scheduleDevelopmentBackup();
logInfo("worker.started", {
  storageRoot: appEnv.storageRoot,
});

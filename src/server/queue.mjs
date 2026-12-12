import { Queue } from "bullmq";
import IORedis from "ioredis";

import { appEnv } from "./env.mjs";

export const QUEUE_NAMES = {
  DATASET_PROCESSING: "dataset-processing",
  EMAIL_DELIVERY: "email-delivery",
  STRIPE_FULFILLMENT: "stripe-fulfillment",
};

const globalForQueue = globalThis;

function createRedisConnection() {
  const connection = new IORedis(appEnv.redisUrl, {
    maxRetriesPerRequest: null,
    lazyConnect: true,
  });

  connection.on("error", () => {
    // BullMQ and health checks handle connection failures explicitly.
  });

  return connection;
}

export function getRedisConnection() {
  if (!globalForQueue.__pixelleadsRedis) {
    globalForQueue.__pixelleadsRedis = createRedisConnection();
  }

  return globalForQueue.__pixelleadsRedis;
}

const queueStore = globalForQueue.__pixelleadsQueues || new Map();
if (process.env.NODE_ENV !== "production") {
  globalForQueue.__pixelleadsQueues = queueStore;
}

export function getQueue(name) {
  if (!queueStore.has(name)) {
    queueStore.set(
      name,
      new Queue(name, {
        connection: getRedisConnection(),
        defaultJobOptions: {
          attempts: 3,
          removeOnComplete: 100,
          removeOnFail: 100,
          backoff: {
            type: "exponential",
            delay: 1000,
          },
        },
      })
    );
  }

  return queueStore.get(name);
}

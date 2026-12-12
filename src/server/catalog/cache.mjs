import prisma from "../prisma.mjs";

// Cache only public metadata. Preview rows, orders and sessions never enter this index.
const state = globalThis.__plCatalog ||= {};
const lifetime = 30_000;

export function invalidateCatalog() {
  state.generation = (state.generation || 0) + 1;
  state.check = null;
  state.job = null;
  state.revision = null;
}

// One small result per concurrent request group. PostgreSQL's xmin changes on a
// committed write even when two workers generate the same Prisma timestamp.
async function readRevision() {
  const [row] = await prisma.$queryRaw`
    SELECT json_build_array(
      (SELECT json_build_array(count(*), max("updatedAt"), sum(xmin::text::bigint))
       FROM "Dataset" WHERE status = 'PUBLISHED'),
      (SELECT json_build_array(count(*), max("updatedAt"), sum(xmin::text::bigint))
       FROM "DatasetVersion"),
      (SELECT json_build_array(count(*), max("updatedAt"), sum(xmin::text::bigint))
       FROM "DatasetPreview" WHERE status = 'READY'),
      (SELECT json_build_array(count(*), max("updatedAt"), sum(xmin::text::bigint))
       FROM "PricingTier"),
      (SELECT json_build_array(count(*), max("updatedAt"), sum(xmin::text::bigint))
       FROM "Price" WHERE "isActive")
    )::text AS revision
  `;
  return row.revision;
}

export async function cachedIndex(load) {
  const generation = state.generation;
  const check = state.check ||= readRevision();
  try {
    const revision = await check;
    if (state.generation !== generation) return cachedIndex(load);
    if (!state.job || revision !== state.revision || Date.now() >= state.until) {
      const job = Promise.resolve().then(load);
      state.job = job;
      state.revision = revision;
      state.until = Date.now() + lifetime;
      job.catch(() => { if (state.job === job) invalidateCatalog(); });
    }
    return state.job;
  } finally {
    if (state.check === check) state.check = null;
  }
}

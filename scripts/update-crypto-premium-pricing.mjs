import prisma from "../src/server/prisma.mjs";
import { getDatasetCatalogPrice, isCryptoDataset } from "../src/lib/dataset-pricing.js";

const APPLY = process.argv.includes("--apply");
const CURRENCY = "USD";

function serializePrice(price) {
  if (!price) return null;
  return {
    id: price.id,
    amount: Number(price.amount),
    currency: price.currency,
  };
}

async function main() {
  const datasets = await prisma.dataset.findMany({
    include: {
      prices: {
        where: { isActive: true },
        orderBy: { createdAt: "desc" },
      },
    },
    orderBy: { title: "asc" },
  });

  const cryptoDatasets = datasets.filter((dataset) =>
    isCryptoDataset(dataset.title, dataset.tags)
  );
  const changes = [];

  for (const dataset of cryptoDatasets) {
    const targetAmount = getDatasetCatalogPrice(dataset.title, dataset.tags);
    const activePrice = dataset.prices[0] || null;
    const hasCryptoTag = dataset.tags.some((tag) => tag.toLowerCase() === "crypto");
    const priceMatches =
      dataset.prices.length === 1 &&
      Number(activePrice?.amount) === targetAmount &&
      activePrice?.currency === CURRENCY;

    const change = {
      id: dataset.id,
      slug: dataset.slug,
      title: dataset.title,
      previousPrice: serializePrice(activePrice),
      targetPrice: { amount: targetAmount, currency: CURRENCY },
      activePriceCount: dataset.prices.length,
      addCryptoTag: !hasCryptoTag,
      priceChangeRequired: !priceMatches,
    };
    changes.push(change);

    if (!APPLY || (priceMatches && hasCryptoTag)) continue;

    await prisma.$transaction(async (tx) => {
      if (!hasCryptoTag) {
        await tx.dataset.update({
          where: { id: dataset.id },
          data: { tags: { set: [...dataset.tags, "crypto"] } },
        });
      }

      if (!priceMatches) {
        await tx.price.updateMany({
          where: { datasetId: dataset.id, isActive: true },
          data: { isActive: false },
        });
        await tx.price.create({
          data: {
            datasetId: dataset.id,
            amount: targetAmount,
            currency: CURRENCY,
            isActive: true,
          },
        });
      }
    });
  }

  const report = {
    mode: APPLY ? "apply" : "dry-run",
    matched: changes.length,
    priceChanges: changes.filter((change) => change.priceChangeRequired).length,
    tagChanges: changes.filter((change) => change.addCryptoTag).length,
    unchanged: changes.filter(
      (change) => !change.priceChangeRequired && !change.addCryptoTag
    ).length,
    datasets: changes,
  };

  process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

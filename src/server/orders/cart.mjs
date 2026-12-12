import { datasetOffer, orderQuantity } from "../../lib/dataset-pricing.js";
import { normalizeCart } from "../../lib/cart.js";
import prisma from "../prisma.mjs";

// The browser supplies only the listing and chosen quantity. The catalog is
// repriced at every boundary, including the transaction that creates the order.
export async function priceCart(items, { db = prisma, preview = false, allowDefault = false } = {}) {
  const entries = normalizeCart(items, { preview: preview || allowDefault });
  if (!entries) return null;
  const datasets = await db.dataset.findMany({
    where: { slug: { in: entries.map((item) => item.slug) }, status: "PUBLISHED" },
    select: {
      id: true, slug: true, title: true, tags: true, subtitle: true, description: true,
      currentVersionId: true, pricingGroup: true, pricingTier: true,
      prices: { where: { isActive: true }, orderBy: [{ createdAt: "desc" }, { id: "desc" }], take: 1, select: { currency: true } },
    },
  });
  const bySlug = new Map(datasets.map((dataset) => [dataset.slug, dataset]));
  const lines = entries.map(({ slug, records }) => {
    const dataset = bySlug.get(slug);
    if (!dataset?.currentVersionId) return { slug, title: dataset?.title || slug, records, options: [], unavailable: true };
    const { options, currency } = datasetOffer({ ...dataset, price: dataset.prices[0] });
    const quantity = orderQuantity(dataset, records || undefined);
    const chosen = options.find((tier) => tier.records === quantity);
    const valid = Number.isFinite(chosen?.amount) && chosen.amount > 0 && chosen.amount <= 99999999.99;
    return {
      title: dataset.title, slug, records: chosen?.records ?? records, amount: valid ? chosen.amount : null,
      currency, options, unavailable: !valid,
    };
  });
  const currency = lines[0].currency || "USD";
  const cents = lines.reduce((sum, line) => sum + Math.round((line.amount || 0) * 100), 0);
  const ready = lines.every((line) => !line.unavailable && line.currency === currency) && cents > 0 && cents <= 9999999999;
  const quote = { lines, currency, total: ready ? cents / 100 : null };
  if (preview || !ready) return quote;

  return {
    ...quote,
    orderItems: lines.map(({ slug, records, amount }) => {
      const dataset = bySlug.get(slug);
      return {
        type: "DATASET", datasetId: dataset.id, datasetVersionId: dataset.currentVersionId,
        title: dataset.title, description: dataset.subtitle || dataset.description || null,
        quantity: records, unitAmount: amount / records, totalAmount: amount,
        metadata: { datasetSlug: slug, requestedRecords: records },
      };
    }),
  };
}

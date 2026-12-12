const FINANCIAL_KEYWORDS = [
  "bank",
  "finance",
];

const CRYPTO_KEYWORDS = [
  "crypto",
  "coinbase",
  "bitcoin",
  "ethereum",
  "blockchain",
  "binance",
  "usdt",
  "btc",
];

function normalizeTags(tags = []) {
  return (tags || []).map((tag) => String(tag || "").toLowerCase());
}

function titleContainsKeyword(title, keyword) {
  const normalizedTitle = String(title || "").toLowerCase();
  const escapedKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^a-z0-9])${escapedKeyword}([^a-z0-9]|$)`, "i").test(normalizedTitle);
}

export function isCryptoDataset(title = "", tags = []) {
  const normalizedTags = normalizeTags(tags);

  return (
    CRYPTO_KEYWORDS.some((keyword) => titleContainsKeyword(title, keyword)) ||
    normalizedTags.some((tag) => ["crypto", "cryptocurrency", "digital-assets"].includes(tag))
  );
}

export function isPremiumDataset(title = "", tags = []) {
  const normalizedTags = normalizeTags(tags);

  return (
    isCryptoDataset(title, tags) ||
    FINANCIAL_KEYWORDS.some((keyword) => titleContainsKeyword(title, keyword)) ||
    normalizedTags.some((tag) => ["banking", "finance", "financial"].includes(tag))
  );
}

export function isProfessionalDataset(title = "", tags = []) {
  const name = String(title || "").toLowerCase();
  const normalizedTags = normalizeTags(tags);

  return (
    name.includes("b2b") ||
    name.includes("founder") ||
    name.includes("ceo") ||
    normalizedTags.includes("b2b")
  );
}

const baseGroups = {
  Premium: { type: "Premium", rate: 0.2, tiers: [1000, 5000, 10000] },
  Professional: { type: "Professional", rate: 0.003, tiers: [10000, 50000, 100000] },
  Standard: { type: "Standard", rate: 0.003, tiers: [25000, 100000, 250000] },
};

// Classify new imports once. Existing listings use their stored pricing relation.
export function getDatasetPricing(title = "", tags = []) {
  if (isPremiumDataset(title, tags)) return baseGroups.Premium;
  if (isProfessionalDataset(title, tags)) return baseGroups.Professional;
  return baseGroups.Standard;
}

export function calculateDatasetPrice(title, tags, records) {
  const normalizedRecords = Number(records);
  if (!Number.isFinite(normalizedRecords) || normalizedRecords <= 0) {
    throw new Error("A valid record quantity is required.");
  }

  return Math.round(normalizedRecords * getDatasetPricing(title, tags).rate * 100) / 100;
}

export function getDefaultDatasetRecords(title, tags) {
  return getDatasetPricing(title, tags).tiers[0];
}

export function getDatasetCatalogPrice(title, tags) {
  const pricing = getDatasetPricing(title, tags);
  return calculateDatasetPrice(title, tags, pricing.tiers[0]);
}

// Sample row counts describe the preview file. Only the quantity tiers set the purchase total.
export function datasetOffer({ title, tags = [], price, currentVersionId, pricingGroup, pricingTier }) {
  const currency = price?.currency || "USD";
  const type = pricingGroup || pricingTier?.group || getDatasetPricing(title, tags).type;
  const fallback = baseGroups[type] || baseGroups.Standard;
  const quantities = pricingTier?.quantities || fallback.tiers;
  const options = !currentVersionId ? [] : quantities.map((records, i) => ({
    records,
    amount: pricingTier ? pricingTier.amountCents[i] / 100 : Math.round(records * fallback.rate * 100) / 100,
  }));
  return { type, currency, options };
}

export function formatDatasetPrice(amount, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency", currency, minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);
}

export function orderQuantity(dataset, value) {
  const { options } = datasetOffer(dataset);
  if (value == null || value === "") return options[0]?.records;
  return options.find(({ records }) => records === Number(value))?.records;
}

export const pricingGroups = ["Standard", "Professional", "Premium"];
export const catalogFields = {
  displayName: "Display title",
  description: "Description",
  country: "Country",
  industry: "Industry",
  audience: "Audience",
  pricingGroup: "Pricing group",
};

export function slugifyDataset(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function missingCatalogFields(row) {
  return Object.keys(catalogFields).filter((key) => !row[key]?.trim());
}

export function featureSlots(rows) {
  const slots = Array(6).fill(null);
  for (const { id, featuredRank } of rows) {
    if (featuredRank >= 1 && featuredRank <= slots.length) slots[featuredRank - 1] = id;
  }
  return slots;
}

export function parsePriceCents(input) {
  const value = String(input).trim();
  if (!/^\d{1,8}(?:\.\d{1,2})?$/.test(value)) return null;
  const [whole, cents = ""] = value.split(".");
  return Number(whole) * 100 + Number(cents.padEnd(2, "0"));
}

export function validPriceSteps(values) {
  return values.length === 3 && values.every((n, i) =>
    Number.isInteger(n) && n > 0 && n <= 2147483647 && (!i || n > values[i - 1]));
}

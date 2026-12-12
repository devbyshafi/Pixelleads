export const CART_LIMIT = 20;

export function normalizeCart(items, { preview = false } = {}) {
  if (!Array.isArray(items) || !items.length || items.length > CART_LIMIT) return null;
  const seen = new Set();
  const result = [];
  for (const item of items) {
    const { slug, records } = item || {};
    if (typeof slug !== "string" || !slug || slug.length > 160 || slug !== slug.trim() || /[/?#\\]/.test(slug) || seen.has(slug)) return null;
    if (records !== 0 || !preview) {
      if (!Number.isSafeInteger(records) || records < 1 || records > 2147483647) return null;
    }
    result.push({ slug, records });
    seen.add(slug);
  }
  return result;
}

export function parseCart(value, options) {
  if (typeof value !== "string" || value.length > 5200) return null;
  try {
    return normalizeCart(JSON.parse(value), options);
  } catch {
    return null;
  }
}

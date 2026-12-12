// The browser, compatibility endpoints and XLSX export share a single public projection.
// Only explicitly public, general attributes can show a value. Unknown columns stay masked.
const publicFields = new Set([
  "country", "countrycode", "state", "province", "region", "city", "industry", "sector",
  "category", "businesscategory", "gender", "jobtitle", "department", "language", "occupation",
]);
const mask = "Hidden by Pixelleads";

function publicCell(column, value) {
  if (value == null || value === "") return "";
  const key = column.toLowerCase().replace(/[^a-z]/g, "");
  if (!publicFields.has(key) || typeof value !== "string") return mask;
  const text = value.trim();
  return /^[\p{L}][\p{L}\p{M} ',.&()/-]{0,79}$/u.test(text) && !/\w\.\w|pixelleads/i.test(text) ? text : mask;
}

export function publicPreview(preview) {
  if (!preview || preview.status !== "READY") return null;
  const source = (Array.isArray(preview.columns) ? preview.columns : []).map(String);
  const columns = source.map((column, index) =>
    /^[\p{L}_][\p{L}\p{M}_ /().&-]{0,65}$/u.test(column) && !/\w\.\w/.test(column)
      ? column : `Field ${index + 1}`);
  const rows = (Array.isArray(preview.rows) ? preview.rows : []).slice(0, 50).map((row) =>
    Object.fromEntries(columns.map((column, i) => [
      column, publicCell(column, Object.hasOwn(row || {}, source[i]) ? row[source[i]] : null),
    ])));
  return {
    id: preview.id, status: preview.status, rowCount: preview.rowCount,
    columnCount: preview.columnCount, columns, rows,
  };
}

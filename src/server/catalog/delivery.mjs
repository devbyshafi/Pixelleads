// Imported catalogs may point the source and sample at the very same file.
// An entry in a metadata-only local snapshot cannot be downloaded either.
export function hasFullSource(version) {
  const file = version?.sourceFile;
  return Boolean(file?.id && file.storageDriver !== "local-catalog-metadata" && file.id !== version.sampleFileId);
}

export function readyQuantity(version) {
  // With a separate sample, the version row count describes the sample.
  return hasFullSource(version) && !version.sampleFileId && version.rowCount > 0
    ? version.rowCount : null;
}

export function hasMatchingSource(item) {
  const count = readyQuantity(item.datasetVersion);
  return count !== null && count === item.quantity;
}

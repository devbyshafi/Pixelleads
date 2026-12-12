import assert from "node:assert/strict";
import test from "node:test";

import { datasetOffer, orderQuantity } from "../src/lib/dataset-pricing.js";
import { toDatasetCard } from "../src/server/catalog/cards.mjs";
import { hasFullSource, hasMatchingSource, readyQuantity } from "../src/server/catalog/delivery.mjs";
import { publicPreview } from "../src/server/catalog/public-preview.mjs";
import { serializeCatalogDataset } from "../src/server/catalog/serializer.mjs";

test("category quantities and totals apply with or without a saved price", () => {
  const cases = [
    ["Vietnam-02", [], [[25000, 75], [100000, 300], [250000, 750]]],
    ["Business", ["b2b"], [[10000, 30], [50000, 150], [100000, 300]]],
    ["Bank B2B", [], [[1000, 200], [5000, 1000], [10000, 2000]]],
    ["Digital assets", ["crypto"], [[1000, 200], [5000, 1000], [10000, 2000]]],
  ];
  for (const [title, tags, prices] of cases) {
    for (const price of [null, { currency: "USD", amount: 1 }]) {
      const item = { title, tags, price, currentVersionId: "current" };
      assert.deepEqual(datasetOffer(item).options.map(({ records, amount }) => [records, amount]), prices);
      assert.equal(orderQuantity(item), prices[0][0]);
      assert.equal(orderQuantity(item, String(prices[1][0])), prices[1][0]);
      assert.equal(orderQuantity(item, 500), undefined);
      assert.equal(orderQuantity({ ...item, currentVersionId: null }), undefined);
    }
  }
});

test("sample size is separate from the catalog price, purchase quantity and delivery", () => {
  const file = { id: "sample", originalName: "sample.xlsx" };
  const listing = serializeCatalogDataset({
    title: "Vietnam-02", slug: "vietnam-02", currentVersionId: "version",
    currentVersion: {
      id: "version", createdAt: new Date(0), rowCount: 500, sampleFileId: file.id,
      sourceFile: file, sampleFile: file, previews: [{ status: "READY", rowCount: 6, columnCount: 3 }],
    },
  });
  const card = toDatasetCard(listing);
  assert.equal(card.sampleRows, 500);
  assert.equal(card.readyQuantity, null);
  assert.equal(card.sampleUrl, "/api/catalog/datasets/vietnam-02/sample");
  assert.deepEqual(card.options[0], { records: 25000, amount: 75 });
  assert.equal(listing.price.amount, card.options[0].amount);
  assert.equal(listing.preview, null);
});

test("public preview only returns approved fields and masks unrecognized values", () => {
  const row = {
    country: "Việt Nam", email: "test@example.invalid", phone: "123456789", notes: "private",
    city: "example.invalid", industry: "=1+2", sector: { value: "unknown" }, "123-45": "protected",
    job_title: "Sales Manager", extra: "not part of the header",
  };
  const columns = Object.keys(row).slice(0, -1);
  const preview = { status: "READY", columns, rows: Array(60).fill(row) };
  const result = publicPreview(preview);
  assert.equal(result.rows.length, 50);
  assert.equal(result.rows[0].country, row.country);
  assert.equal(result.rows[0].job_title, row.job_title);
  assert.equal(result.columns[7], "Field 8");
  for (const key of ["email", "phone", "notes", "city", "industry", "sector", "Field 8"]) {
    assert.equal(result.rows[0][key], "Hidden by Pixelleads");
  }
  assert.equal(Object.hasOwn(result.rows[0], "extra"), false);
  assert.equal(publicPreview({ ...preview, status: "PENDING" }), null);
  assert.equal(publicPreview(null), null);
});

test("automatic delivery requires a full file with an unambiguous matching quantity", () => {
  const version = { sourceFile: { id: "full", storageDriver: "local" }, rowCount: 25000 };
  const matches = (datasetVersion) => hasMatchingSource({ datasetVersion, quantity: 25000 });
  assert.equal(readyQuantity(version), 25000);
  assert.equal(matches(version), true);
  assert.equal(matches({ ...version, rowCount: 500 }), false);
  assert.equal(matches({ ...version, sampleFileId: "different" }), false);
  assert.equal(hasFullSource({ ...version, sampleFileId: "full" }), false);
  assert.equal(hasFullSource({ sourceFile: { id: "file", storageDriver: "local-catalog-metadata" } }), false);
  assert.equal(hasFullSource(null), false);
});

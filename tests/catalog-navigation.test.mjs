import test from "node:test";
import assert from "node:assert/strict";
import { resultsPath, resultsQuery } from "../src/app/datasets/paths.js";

test("a listing returns to the selected catalog filters and page", () => {
  const filters = { q: "Food & retail", tag: "B2B", sort: "price-asc", page: 4 };
  const listing = new URLSearchParams("from=catalog&" + resultsQuery(filters));
  listing.set("preview", "1");
  listing.set("records", "100000");
  assert.equal(resultsPath(Object.fromEntries(listing)), "/datasets?q=Food+%26+retail&tag=B2B&sort=price-asc&page=4");
});

test("default catalog navigation stays local and drops unrelated parameters", () => {
  assert.equal(resultsPath({ page: 1, sort: "recent", returnTo: "//example.invalid" }), "/datasets");
  assert.equal(resultsPath({ q: "a?b#c", page: "invalid" }), "/datasets?q=a%3Fb%23c");
});

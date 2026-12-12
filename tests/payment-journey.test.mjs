import assert from "node:assert/strict";
import test from "node:test";
import { normalizeCart, parseCart, CART_LIMIT } from "../src/lib/cart.js";
import { inspectEthereumPayment } from "../src/server/payments/detection.mjs";
import { billingDocument } from "../src/server/orders/billing.mjs";

test("cart strips client amounts and validates quantities, uniqueness and capacity", () => {
  const item = { slug: "one", records: 25000 };
  assert.deepEqual(parseCart(JSON.stringify([{ ...item, amount: 1 }])), [item]);
  for (const items of [[], [item, item], [null], [{ slug: "../one", records: 2 }],
    ...["1", -10, 0, 0.1, 2147483648].map((records) => [{ ...item, records }]),
    Array.from({ length: CART_LIMIT + 1 }, (_, index) => ({ ...item, slug: "item-" + index }))]) {
    assert.equal(normalizeCart(items), null);
  }
  assert.equal(parseCart("[no"), null);
  assert.equal(normalizeCart([{ ...item, records: 0 }], { preview: true })[0].records, 0);
});

test("billing downloads escape user input and withhold receipts until verified", () => {
  const order = {
    id: "fixture", createdAt: new Date(), paidAt: new Date(), status: "PAID",
    manualPaymentSubmission: { reviewStatus: "PENDING", contactName: "<script>bad()</script>", company: "A & B" },
    currency: "USD", totalAmount: 10.53,
    items: [{ title: "<img src=test>", type: "DATASET", quantity: 500, totalAmount: 10.53 }],
  };
  assert.equal(billingDocument(order, "receipt"), null);
  assert.equal(billingDocument(order, "unknown"), null);
  const invoice = billingDocument(order, "invoice");
  assert.match(invoice, /Payment unconfirmed/);
  assert.doesNotMatch(invoice, /<script|<img/);
  assert.match(invoice, /A &amp; B/);
  order.manualPaymentSubmission.reviewStatus = "VERIFIED";
  assert.match(billingDocument(order, "receipt"), /Payment received/);
  order.status = "REFUNDED";
  assert.equal(billingDocument(order, "receipt"), null);
});

const payment = {
  coin: "ETH", network: "ETHEREUM", transactionHash: "0x" + "a".repeat(64), walletAddress: "0x" + "b".repeat(40),
};
const fields = { blockNumber: "0x10", blockHash: "0x" + "c".repeat(64), to: payment.walletAddress };
const tx = { ...fields, value: "0x" + (10n ** 18n + 1n).toString(16), hash: payment.transactionHash };
const receipt = { ...fields, status: "0x1", transactionHash: payment.transactionHash };
const rpcUrl = "https://provider.invalid/test";
function fakeProvider(overrides = {}) {
  const results = {
    eth_chainId: "0x1", eth_blockNumber: "0x12", eth_getTransactionByHash: tx, eth_getTransactionReceipt: receipt,
    ...overrides,
  };
  return async (url, { body, redirect }) => {
    assert.equal(url, rpcUrl);
    assert.equal(redirect, "error");
    const { method, id, params } = JSON.parse(body);
    assert.ok(method in results);
    assert.deepEqual(params, method.startsWith("eth_get") ? [payment.transactionHash] : []);
    return Response.json({ id, jsonrpc: "2.0", result: results[method] });
  };
}

test("Ethereum detection uses read-only mocked lookups and exact wei arithmetic", async () => {
  const result = await inspectEthereumPayment(payment, { rpcUrl, fetchImpl: fakeProvider() });
  assert.equal(result.status, "detected");
  assert.equal(result.amount, "1.000000000000000001");
  assert.equal(result.confirmations, "3");
  for (const [expected, overrides] of [
    ["pending", { eth_getTransactionReceipt: null }],
    ["mismatch", { eth_getTransactionByHash: { ...tx, to: "0x" + "d".repeat(40) } }],
    ["mismatch", { eth_getTransactionByHash: { ...tx, value: "0x0" } }],
    ["network", { eth_chainId: "0x5" }],
    ["failed", { eth_getTransactionReceipt: { ...receipt, status: "0x0" } }],
    ["unavailable", { eth_getTransactionReceipt: { ...receipt, blockHash: "0x" + "a".repeat(64) } }],
    ["unavailable", { eth_blockNumber: "0x9" }],
  ]) {
    const result = await inspectEthereumPayment(payment, { rpcUrl, fetchImpl: fakeProvider(overrides) });
    assert.equal(result.status, expected);
  }
});

test("unsupported, disabled or incomplete lookups never contact a provider", async () => {
  let attempts = 0;
  const fetchImpl = async () => { attempts++; throw new Error(rpcUrl); };
  for (const [status, override, url] of [
    ["unsupported", { network: "Arbitrum" }, rpcUrl], ["unsupported", { coin: "USDT" }, rpcUrl],
    ["disabled", {}, ""], ["disabled", {}, "http://provider.invalid"],
    ["incomplete", { transactionHash: "bad-hash" }, rpcUrl],
  ]) {
    assert.equal((await inspectEthereumPayment({ ...payment, ...override }, { rpcUrl: url, fetchImpl })).status, status);
  }
  assert.equal(attempts, 0);
  const failed = await inspectEthereumPayment(payment, { rpcUrl, fetchImpl });
  assert.equal(failed.status, "unavailable");
  assert.ok(!failed.message.includes(rpcUrl));
});

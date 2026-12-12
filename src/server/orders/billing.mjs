const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escape = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => entities[char]);
const date = (value) => new Date(value).toISOString().slice(0, 10);

export function hasReceipt(order) {
  return Boolean(["PAID", "PROCESSING", "FULFILLED"].includes(order.status)
    && order.paidAt && (!order.manualPaymentSubmission || order.manualPaymentSubmission.reviewStatus === "VERIFIED"));
}

// An offline, script-free document keeps multilingual listing names intact and
// can be printed to paper or PDF without sending the order to another service.
export function billingDocument(order, type) {
  const receipt = type === "receipt";
  if ((!receipt && type !== "invoice") || (receipt && !hasReceipt(order))) return null;
  const manual = order.manualPaymentSubmission;
  const money = new Intl.NumberFormat("en-US", { style: "currency", currency: order.currency, currencyDisplay: "code" });
  const paid = hasReceipt(order);
  const title = receipt ? "Payment receipt" : "Invoice";
  const status = order.status === "REFUNDED" ? "Refunded" : order.status === "CANCELLED" ? "Cancelled" : paid ? "Paid" : "Payment unconfirmed";
  const buyer = [manual?.contactName, manual?.company].filter(Boolean).map(escape).join(" · ");
  const rows = order.items.map((item) =>
    `<tr><td>${escape(item.title)}</td><td>${item.type === "DATASET" ? item.quantity.toLocaleString("en-US") : "Custom"}</td><td>${money.format(item.totalAmount)}</td></tr>`
  ).join("");
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<title>${title} · Pixelleads · ${escape(order.id)}</title>
<style>
*{box-sizing:border-box} body{background:#f2f7f4;color:#122f25;font:16px/1.55 system-ui,sans-serif;margin:0}
main{margin:4vw auto;padding:clamp(18px,5vw,54px);max-width:830px;background:#fff;overflow-wrap:anywhere}
header,footer{display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap}
header{border-bottom:2px solid #126044;padding-bottom:18px}header b{font-size:24px;letter-spacing:-1px}
h1{font-size:32px;margin:32px 0 5px;letter-spacing:-1px}p{margin:6px 0}small{color:#415f55}
table{width:100%;border-collapse:collapse;margin:36px 0;text-align:left;font-variant-numeric:tabular-nums}
th,td{border-bottom:1px solid #c7dcd4;padding:12px 4px}td:first-child{max-width:18rem}tr{break-inside:avoid}td+td,th+th{text-align:right}tfoot{font-size:1.1em}tfoot td{font-weight:700}
footer{margin-top:36px;border-top:1px solid #c7dcd4;padding-top:18px;font-size:.82rem}
@media(max-width:500px){table{font-size:.84rem}h1{font-size:24px}}
@media print{main{margin:0;padding:0;max-width:none}body{background:white}.hint{display:none}}
</style></head><body><main>
<header><b>Pixelleads</b><span>${status}</span></header>
<h1>${title}</h1><p>${receipt ? "Paid" : "Ordered"} on ${date(receipt ? order.paidAt : order.createdAt)} UTC</p>
<p><small>Order reference</small><br>${escape(order.id)}</p>
${buyer ? "<p><small>Customer</small><br>" + buyer + "</p>" : ""}
<table><thead><tr><th>Dataset</th><th>Records</th><th>Amount</th></tr></thead><tbody>${rows}</tbody>
<tfoot><tr><td colspan="2">${receipt ? "Payment received" : "Order total"}</td><td>${money.format(order.totalAmount)}</td></tr></tfoot></table>
${manual ? "<p>Payment method · " + escape(manual.coin) + " / " + escape(manual.network) + "</p>" : ""}
${!paid && status === "Payment unconfirmed" ? "<p>Payment is under review. If you already paid, do not pay again.</p>" : ""}
<footer><span>pixelleads.store</span><span>support@pixelleads.store</span></footer>
<p class="hint"><small>Use your browser’s Print menu to save a PDF.</small></p>
</main></body></html>`;
}

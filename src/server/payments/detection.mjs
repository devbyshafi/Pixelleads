// Evidence for a human reviewer. A public transaction hash cannot prove who
// sent a transfer or the USD exchange rate the customer used at checkout.
const HASH = /^0x[0-9a-f]{64}$/i;
const ADDRESS = /^0x[0-9a-f]{40}$/i;
const QUANTITY = /^0x[0-9a-f]{1,64}$/i;
const disabled = { status: "disabled", message: "Ethereum lookup is off. Review the transfer manually." };
const unavailable = { status: "unavailable", message: "Couldn’t confirm the transaction with the Ethereum provider. Review manually or try again." };

export function supportsEthereumLookup({ coin, network }) {
  return coin === "ETH" && ["ETH", "ETHEREUM", "ETHEREUM MAINNET", "ERC20", "ERC-20"].includes(network);
}

export function ethereumLookupConfigured(rpcUrl = process.env.PIXELLEADS_ETHEREUM_RPC_URL) {
  if (!rpcUrl) return false;
  try {
    const endpoint = new URL(rpcUrl);
    return endpoint.protocol === "https:" && !endpoint.username && !endpoint.password;
  } catch {
    return false;
  }
}

function formatEth(wei) {
  const digits = wei.toString().padStart(19, "0");
  const fraction = digits.slice(-18).replace(/0+$/, "");
  return digits.slice(0, -18) + (fraction ? "." + fraction : "");
}

export async function inspectEthereumPayment(submission, {
  rpcUrl = process.env.PIXELLEADS_ETHEREUM_RPC_URL, fetchImpl = fetch,
} = {}) {
  if (!supportsEthereumLookup(submission)) return { status: "unsupported", message: "Review this network manually." };
  const hash = submission.transactionHash?.toLowerCase();
  const recipient = submission.walletAddress?.toLowerCase();
  if (!HASH.test(hash) || !ADDRESS.test(recipient)) {
    return { status: "incomplete", message: "A valid ETH transaction hash and receiving address are needed for lookup." };
  }
  if (!ethereumLookupConfigured(rpcUrl)) return disabled;
  try {
    const signal = AbortSignal.timeout(5000);
    async function rpc(id, method, params = []) {
      const response = await fetchImpl(rpcUrl, {
        method: "POST", signal, redirect: "error", cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
      });
      if (!response.ok) throw new Error("Provider unavailable");
      const payload = await response.json();
      if (payload.error || payload.id !== id || payload.jsonrpc !== "2.0" || !("result" in payload)) throw new Error("Invalid RPC response");
      return payload.result;
    }
    const [chain, receipt, tx, height] = await Promise.all([
      rpc(1, "eth_chainId"), rpc(2, "eth_getTransactionReceipt", [hash]),
      rpc(3, "eth_getTransactionByHash", [hash]), rpc(4, "eth_blockNumber"),
    ]);
    if (chain !== "0x1") return { status: "network", message: "The provider is not connected to Ethereum mainnet." };
    if (!receipt || !tx) return { status: "pending", message: "No confirmed transfer found yet. Check the hash and network." };
    if (tx.hash?.toLowerCase() !== hash || receipt.transactionHash?.toLowerCase() !== hash ||
        !HASH.test(tx.blockHash) || receipt.blockHash !== tx.blockHash || receipt.blockNumber !== tx.blockNumber ||
        ![tx.value, tx.blockNumber, height].every((value) => QUANTITY.test(value)) || BigInt(height) < BigInt(tx.blockNumber)) return unavailable;
    if (receipt.status !== "0x1") return { status: "failed", message: "The transaction did not succeed. Check the transfer manually." };
    if (tx.to?.toLowerCase() !== recipient || receipt.to?.toLowerCase() !== recipient || BigInt(tx.value) === 0n) {
      return { status: "mismatch", message: "No direct ETH transfer to the order’s receiving wallet was found." };
    }
    const confirmations = (BigInt(height) - BigInt(tx.blockNumber) + 1n).toString();
    const amount = formatEth(BigInt(tx.value));
    return {
      status: "detected", amount, confirmations,
      message: amount + " ETH sent to this wallet · " + confirmations + (confirmations === "1" ? " confirmation." : " confirmations."),
    };
  } catch {
    return unavailable;
  }
}

export async function inspectOrderPayment(db, orderId, options) {
  const payment = await db.manualPaymentSubmission.findUnique({
    where: { orderId },
    select: { coin: true, network: true, walletAddress: true, transactionHash: true },
  });
  if (!payment) return null;
  if (HASH.test(payment.transactionHash)) {
    const duplicate = await db.manualPaymentSubmission.findFirst({
      where: {
        orderId: { not: orderId },
        transactionHash: { equals: payment.transactionHash, mode: "insensitive" },
        reviewStatus: { not: "REJECTED" },
      },
      select: { orderId: true },
    });
    if (duplicate) return {
      status: "duplicate",
      message: "This transaction is also on order " + duplicate.orderId.slice(0, 8) + ". Check both orders before approving.",
    };
  }
  return inspectEthereumPayment(payment, options);
}

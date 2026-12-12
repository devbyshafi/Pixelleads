import AdminPaymentMethodsClient from "../../components/AdminPaymentMethodsClient";
import { AdminInsightCard, AdminPageHeader } from "../../components/AdminUi";
import { ethereumLookupConfigured, supportsEthereumLookup } from "@/server/payments/detection.mjs";
import { listAdminCryptoPaymentMethods } from "@/server/payments/crypto.mjs";

export const dynamic = "force-dynamic";

export default async function AdminPaymentsPage() {
  const methods = await listAdminCryptoPaymentMethods();
  const enabledCount = methods.filter((method) => method.isEnabled).length;
  const generatedCount = methods.filter((method) => method.generatedQr).length;

  const hasEthWallet = methods.some((method) => method.isEnabled && supportsEthereumLookup(method));
  const configured = ethereumLookupConfigured();

  return (
    <div className="space-y-5">
      <AdminPageHeader
        eyebrow="Admin / Payments"
        title="Crypto payment methods"
        description="Choose which wallets buyers see and check the QR code for each network."
        stats={
          <>
            <AdminInsightCard iconName="orders" label="Wallets" value={methods.length} detail="saved methods" />
            <AdminInsightCard iconName="check" label="Enabled" value={enabledCount} detail="shown on checkout" />
            <AdminInsightCard iconName="activity" label="Generated QR" value={generatedCount} detail="address-based QR" />
            <AdminInsightCard iconName="alert" label="Disabled" value={methods.length - enabledCount} detail="hidden from buyers" />
          </>
        }
      />
      <AdminPaymentMethodsClient initialMethods={methods} />
      <section className="rounded-2xl border border-[color:var(--admin-border)] bg-[color:var(--admin-surface-strong)] p-5">
        <h2 className="font-bold">Payment review</h2>
        <p className="mt-2 text-sm text-[color:var(--muted)]">Every transfer requires manual approval. Check each enabled QR against its receiving wallet and network before publishing.</p>
        <p className="mt-3 text-sm"><strong>Ethereum lookup · {configured ? hasEthWallet ? "Configured" : "No enabled ETH wallet" : "Off"}</strong></p>
        <p className="mt-1 text-sm text-[color:var(--muted)]">{configured ?
          "Opening an ETH mainnet proof with a transaction hash checks the receiving wallet, amount and confirmations." :
          <>To check ETH mainnet transfers during review, set <code className="break-all">PIXELLEADS_ETHEREUM_RPC_URL</code> to an HTTPS provider endpoint on the server.</>}</p>
      </section>
    </div>
  );
}

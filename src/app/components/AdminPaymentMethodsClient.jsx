"use client";

import { useRouter } from "next/navigation";
import { FiPlus } from "react-icons/fi";
import PaymentDrawer from "./PaymentDrawer";
import WalletCode from "./WalletCode";
import { useMemo, useState } from "react";
import {
  AdminActionGroup,
  AdminButton,
  AdminEmptyState,
  AdminPopup,
  AdminInput,
  AdminMessage,
  AdminPanel,
  AdminSelect,
  AdminTextarea,
  AdminToolbar,
  AdminStatusBadge,
} from "./AdminUi";

const EMPTY_FORM = {
  id: "",
  code: "BTC",
  label: "Bitcoin",
  coin: "BTC",
  network: "Bitcoin",
  walletAddress: "",
  qrImageUrl: "",
  instructions: "",
  sortOrder: "0",
  isEnabled: true,
};

const QUICK_METHODS = {
  BTC: { code: "BTC", label: "Bitcoin", coin: "BTC", network: "Bitcoin" },
  ETH: { code: "ETH", label: "Ethereum", coin: "ETH", network: "Ethereum" },
  USDT_TRC20: { code: "USDT_TRC20", label: "USDT TRC20", coin: "USDT", network: "TRC20" },
};

function maskAddress(value = "") {
  if (!value) return "No address";
  if (value.length <= 12) return "••••••";
  return `${value.slice(0, 6)}••••••${value.slice(-5)}`;
}

function normalizeMethod(method) {
  return {
    ...EMPTY_FORM,
    ...method,
    qrImageUrl: method.generatedQr || method.qrFile ? "" : method.qrImageUrl || "",
    sortOrder: String(method.sortOrder ?? 0),
    isEnabled: Boolean(method.isEnabled),
  };
}

function checkoutOrder(a, b) {
  return Number(b.isEnabled) - Number(a.isEnabled)
    || a.sortOrder - b.sortOrder
    || a.createdAt.localeCompare(b.createdAt);
}

function checkoutRoles(methods) {
  const seen = new Set();
  return new Map(methods.filter((method) => method.isEnabled).map((method) => {
    const key = (method.coin + "-" + method.network).toUpperCase();
    const role = seen.has(key) ? "Backup" : "Primary";
    seen.add(key);
    return [method.id, role];
  }));
}

function previewMethod(method) {
  // Uploaded and generated admin QRs may be cached. A just-edited wallet
  // needs a new cache key even when its underlying endpoint stays the same.
  if (!method.generatedQr && !method.qrFile) return method;
  return { ...method, qrImageUrl: method.qrImageUrl + "?v=" + Date.parse(method.updatedAt) };
}

export default function AdminPaymentMethodsClient({ initialMethods = [] }) {
  const router = useRouter();
  const [methods, setMethods] = useState(() => [...initialMethods].sort(checkoutOrder));
  const [form, setForm] = useState(null);
  const [query, setQuery] = useState("");
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [preview, setPreview] = useState(null);
  const roles = useMemo(() => checkoutRoles(methods), [methods]);
  const term = query.trim().toLowerCase();
  const visibleMethods = methods.filter((method) =>
    [method.code, method.label, method.coin, method.network, roles.get(method.id) || "Disabled"]
      .some((value) => value.toLowerCase().includes(term))
  );

  function edit(method) {
    setForm(method ? normalizeMethod(method) : EMPTY_FORM);
    setMessage("");
    setError("");
  }

  function field(name) {
    return {
      name,
      value: form[name],
      onChange: (event) => setForm({ ...form, [name]: event.target.value }),
    };
  }

  async function saveMethod(event) {
    event.preventDefault();
    if (pending) return;
    const formData = new FormData(event.currentTarget);
    if (form.qrImageUrl && !/^(https:\/\/|\/(?![\\/]))/i.test(form.qrImageUrl.trim())) {
      setError("Enter a secure HTTPS image URL or local path beginning with a single slash.");
      return;
    }
    const original = methods.find((method) => method.id === form.id);
    const changed = original && (original.walletAddress !== form.walletAddress.trim()
      || original.coin !== form.coin.trim().toUpperCase() || original.network.toUpperCase() !== form.network.trim().toUpperCase());
    if (changed && !original.generatedQr && !formData.get("qrFile")?.size &&
        (original.qrFile || (form.qrImageUrl && form.qrImageUrl.trim() === original.qrImageUrl))) {
      setError("The wallet details changed. Replace the existing QR so the destination and network still match.");
      return;
    }
    setPending(true);
    setMessage("");
    setError("");
    if (original?.updatedAt) formData.set("updatedAt", original.updatedAt);
    formData.set("isEnabled", form.isEnabled ? "true" : "false");
    const url = form.id ? "/api/admin/payment-methods/" + form.id : "/api/admin/payment-methods";
    try {
      const response = await fetch(url, { method: form.id ? "PATCH" : "POST", body: formData });
      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setError(payload.error || "Could not save the wallet.");
        return;
      }
      const saved = payload.method;
      setMethods((current) => [...current.filter((item) => item.id !== saved.id), saved].sort(checkoutOrder));
      setMessage(saved.label + " saved. " + (saved.isEnabled ? "Available at checkout." : "Hidden from checkout."));
      setForm(null);
      setQuery("");
      router.refresh();
    } catch {
      setError("Couldn’t confirm the change. Refresh the wallet list before saving again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <AdminPanel title="Wallet methods" description="Enabled wallets appear first. The first wallet for each coin and network is the primary option."
      action={<AdminButton onClick={() => edit(null)} aria-haspopup="dialog"><FiPlus aria-hidden="true" className="mr-2" /> Add wallet</AdminButton>}>
      <div id="payment-queue-focus" tabIndex={-1} className="space-y-4">
        {!roles.size && <AdminMessage type="error">Crypto checkout is unavailable. Enable a wallet to accept payments.</AdminMessage>}
        <AdminToolbar searchValue={query} onSearchChange={setQuery} searchPlaceholder="Search wallets" searchLabel="Search wallets by name, coin or network" />
        <AdminMessage>{message}</AdminMessage>
        {!visibleMethods.length ? <AdminEmptyState title={term ? "No matching wallets" : "No wallets yet"}
          description={term ? "Try a different name, coin or network." : "Add a wallet and check the QR before accepting payments."} /> :
          <div className="divide-y divide-[color:var(--admin-border)]">
            {visibleMethods.map((method) => (
              <article key={method.id} className="grid min-w-0 items-center gap-3 py-4 text-sm [overflow-wrap:anywhere] md:grid-cols-[minmax(0,1fr)_minmax(0,.95fr)_auto]">
                <div>
                  <h3 className="font-bold">{method.label}</h3>
                  <p className="mt-1">{method.coin} / {method.network}</p>
                  <p className="mt-1 font-mono text-xs text-[color:var(--muted)]">{maskAddress(method.walletAddress)}</p>
                </div>
                <div>
                  <AdminStatusBadge status={method.isEnabled ? "READY" : "DRAFT"}>{roles.get(method.id) || "Disabled"}</AdminStatusBadge>
                  <p className="mt-1.5 text-xs text-[color:var(--muted)]">Order {method.sortOrder} · {method.generatedQr ? "Generated QR" : method.qrFile ? "Uploaded QR" : "Linked QR"}</p>
                </div>
                <AdminActionGroup>
                  <AdminButton variant="ghost" aria-haspopup="dialog" onClick={() => setPreview(method)}>Preview QR</AdminButton>
                  <AdminButton aria-haspopup="dialog" onClick={() => edit(method)}>Edit</AdminButton>
                </AdminActionGroup>
              </article>
            ))}
          </div>}
      </div>

      <AdminPopup open={!!preview} title="Checkout preview" onClose={() => setPreview(null)}
        description={preview?.isEnabled ? "Check the destination and network in your wallet." : "This wallet is hidden from buyers."}>
        {preview && <div className="space-y-3 text-center [overflow-wrap:anywhere]">
          <h3 className="text-lg font-bold">{preview.coin} / {preview.network}</h3>
          <p>{preview.label}</p>
          <WalletCode method={previewMethod(preview)} preview />
          {preview.instructions && <p className="whitespace-pre-line text-sm">{preview.instructions}</p>}
        </div>}
      </AdminPopup>

      {form && <PaymentDrawer title={form.id ? "Edit wallet" : "Add wallet"} subtitle="Verify the address and QR before enabling checkout."
        busy={pending} onClose={() => setForm(null)}>
        <form onSubmit={saveMethod} className="space-y-4">
          <fieldset disabled={pending} className="min-w-0 space-y-4 text-sm">
            {!form.id && <div>
              <p className="mb-2 font-bold">Quick setup</p>
              <AdminActionGroup>
                {Object.values(QUICK_METHODS).map((preset) => (
                  <AdminButton key={preset.code} variant={preset.code === form.code ? "primary" : "ghost"}
                    onClick={() => setForm({ ...form, ...preset })}>{preset.label}</AdminButton>
                ))}
              </AdminActionGroup>
            </div>}
            <div className="grid gap-3 sm:grid-cols-2">
              <label>Internal code<AdminInput className="mt-1" {...field("code")} required /></label>
              <label>Buyer-facing name<AdminInput className="mt-1" {...field("label")} required /></label>
              <label>Coin<AdminInput className="mt-1" {...field("coin")} required /></label>
              <label>Network<AdminInput className="mt-1" {...field("network")} required /></label>
            </div>
            <label className="block">Wallet address
              <AdminTextarea {...field("walletAddress")} className="mt-1 font-mono" spellCheck={false} required />
            </label>
            <div className="rounded-xl border border-[color:var(--admin-border)] bg-[color:var(--admin-soft)] p-4">
              <label className="block">{form.qrFile ? "Replace uploaded QR" : "Upload QR image (optional)"}
                <input name="qrFile" type="file" accept="image/png,image/jpeg,image/webp" className="mt-2 block w-full min-w-0 text-xs" />
              </label>
              {!form.qrFile && <label className="mt-3 block">QR image URL (optional)
                <AdminInput {...field("qrImageUrl")} placeholder="https://…" className="mt-1" />
              </label>}
              <p className="mt-2 text-xs text-[color:var(--muted)]">
                {form.qrFile ? "The saved image stays in use unless replaced." : "Uploaded images take priority. Leave both fields empty to generate a QR from the address."}
              </p>
            </div>
            <label className="block">Buyer instructions (optional)
              <AdminTextarea {...field("instructions")} className="mt-1" />
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              <label>Display order<AdminInput className="mt-1" {...field("sortOrder")} type="number" step="1" required aria-describedby="sort-help" /></label>
              <label>Availability<AdminSelect className="mt-1" value={String(form.isEnabled)} onChange={(event) => setForm({ ...form, isEnabled: event.target.value === "true" })}>
                <option value="true">Enabled on checkout</option>
                <option value="false">Disabled</option>
              </AdminSelect></label>
            </div>
            <p id="sort-help" className="text-xs text-[color:var(--muted)]">Lower numbers appear first. For matching numbers the older wallet appears first.</p>
          </fieldset>
          {error && <p role="alert" className="text-sm font-bold">{error}</p>}
          <AdminActionGroup>
            <AdminButton type="submit" disabled={pending}>{pending ? "Saving…" : "Save wallet"}</AdminButton>
            <AdminButton variant="ghost" disabled={pending} onClick={() => setForm(null)}>Cancel</AdminButton>
          </AdminActionGroup>
        </form>
      </PaymentDrawer>}
    </AdminPanel>
  );
}

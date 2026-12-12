"use client";

import { useState } from "react";
import { parsePriceCents, validPriceSteps } from "@/lib/admin-catalog.mjs";
import { formatDatasetPrice } from "@/lib/dataset-pricing";
import { useCatalogSave } from "./useCatalogSave";
import { AdminButton, AdminInput, AdminMessage, AdminPanel, AdminPopup } from "./AdminUi";
import styles from "./AdminDataset.module.css";

const formatNumber = (amount) => amount.toLocaleString("en-US");
const price = (cents) => formatDatasetPrice(cents / 100);

function EditGroup({ tier, onClose }) {
  const { group, updatedAt, count } = tier;
  const [records, setRecords] = useState(tier.quantities.map(String));
  const [amounts, setAmounts] = useState(tier.amountCents.map((value) => (value / 100).toFixed(2)));
  const [confirm, setConfirm] = useState(false);
  const { save, pending, error } = useCatalogSave();
  const quantities = records.map((value) => /^\d+$/.test(value) ? Number(value) : null);
  const amountCents = amounts.map(parsePriceCents);
  const valid = validPriceSteps(quantities) && validPriceSteps(amountCents);
  const changed = quantities.some((qty, i) => tier.quantities[i] !== qty || tier.amountCents[i] !== amountCents[i]);
  const replace = (items, index, next) => items.map((item, i) => i === index ? next : item);

  return (
    <AdminPopup open title={(confirm ? "Review " : "Edit ") + group + " pricing"} onClose={pending ? undefined : () => onClose()}
      description={count + (count === 1 ? " listing uses " : " listings use ") + "these prices. Existing orders keep their original totals."}>
      {confirm ? (
        <div className="grid gap-3">
          {quantities.map((qty, i) => (
            <div className={styles.note} key={i}>
              <p className={styles.help}>Current · {formatNumber(tier.quantities[i])} records for {price(tier.amountCents[i])}</p>
              <strong>New · {formatNumber(qty)} records for {price(amountCents[i])}</strong>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid gap-3">
          {records.map((qty, i) => (
            <div className={styles.pair} key={i}>
              <label className={styles.label}>Records · {i + 1}
                <AdminInput inputMode="numeric" value={qty} maxLength={10}
                  onChange={(e) => setRecords(replace(records, i, e.target.value))} />
              </label>
              <label className={styles.label}>Price in USD · {i + 1}
                <AdminInput inputMode="decimal" value={amounts[i]} maxLength={11}
                  onChange={(e) => setAmounts(replace(amounts, i, e.target.value))} />
              </label>
            </div>
          ))}
          <p className={styles.help}>Enter increasing whole quantities and increasing prices with up to two decimal places.</p>
          {!valid && <AdminMessage type="error">Check that each quantity and price is positive and greater than the previous one.</AdminMessage>}
        </div>
      )}
      <div className="mt-4 grid gap-3">
        <AdminMessage type="error">{error}</AdminMessage>
        <div className={styles.buttons}>
          <AdminButton variant="ghost" disabled={pending} onClick={() => confirm ? setConfirm(false) : onClose()}>{confirm ? "Back" : "Cancel"}</AdminButton>
          {confirm ? <AdminButton disabled={pending}
            onClick={() => save({ action: "pricing", group, quantities, amountCents, updatedAt }, () => onClose(group + " pricing saved."))}>
            {pending ? "Saving…" : "Save pricing"}
          </AdminButton> : <AdminButton disabled={!valid || !changed} onClick={() => setConfirm(true)}>Review pricing</AdminButton>}
        </div>
      </div>
    </AdminPopup>
  );
}

export default function AdminDatasetPricing({ tiers, editable }) {
  const [active, setActive] = useState(null);
  const [message, setMessage] = useState("");
  return (
    <>
      <AdminMessage>{message}</AdminMessage>
      {!editable && <AdminMessage>Only owners, admins and finance staff can change prices.</AdminMessage>}
      {!tiers.length && <AdminMessage type="error">No pricing groups are configured.</AdminMessage>}
      <div className={styles.prices}>
        {tiers.map((tier) => (
          <AdminPanel key={tier.group} title={tier.group} description={tier.count + (tier.count === 1 ? " listing" : " listings")}>
            <table className={styles.priceTable} aria-label={tier.group + " prices"}>
              <thead><tr><th>Records</th><th>Total USD</th></tr></thead>
              <tbody>{tier.quantities.map((qty, i) => (
                <tr key={qty}><td>{formatNumber(qty)}</td><td>{price(tier.amountCents[i])}</td></tr>
              ))}</tbody>
            </table>
            {editable && <AdminButton variant="ghost" className="mt-5 w-full"
              onClick={() => { setActive(tier); setMessage(""); }}>Edit {tier.group}</AdminButton>}
          </AdminPanel>
        ))}
      </div>
      <AdminPanel title="Assign a pricing group" description="Choose Edit dataset or select several listings in the catalog. Updating the display title, audience, industry or search tags leaves the assigned prices unchanged." />
      {active && <EditGroup tier={active} onClose={(text) => { setActive(null); if (text) setMessage(text); }} />}
    </>
  );
}

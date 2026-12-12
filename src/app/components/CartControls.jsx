"use client";

import {notify} from "@/lib/notice.mjs";
import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import { FiCheck, FiShoppingCart } from "react-icons/fi";
import { CART_LIMIT, parseCart } from "@/lib/cart";

const KEY = "pixelleads.cart.v1";
const EVENT = "pixelleads-cart-change";
let transient = null;

function subscribe(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT, callback);
  };
}

function current() {
  try { return transient ?? localStorage.getItem(KEY) ?? "[]"; }
  catch { return transient ?? "[]"; }
}

function read(value) { return parseCart(value, { preview: true }) || []; }

export function useCart() {
  const value = useSyncExternalStore(subscribe, current, () => null);
  return useMemo(() => value === null ? null : read(value), [value]);
}

export function updateCart(update) {
  const next = JSON.stringify(update(read(current())));
  try {
    localStorage.setItem(KEY, next);
    transient = null;
  } catch {
    transient = next;
  }
  window.dispatchEvent(new Event(EVENT));
}

export function clearPurchasedItems(lines) {
  updateCart((items) => items.filter((item) => !lines.some((line) =>
    line.slug === item.slug && (!item.records || line.records === item.records))));
}

export function CartLink({ className = "" }) {
  const cart = useCart();
  const count = cart?.length || 0;
  return (
    <Link href="/cart" className={"relative inline-flex min-h-10 min-w-10 items-center justify-center " + className}
      title="Your cart" aria-label={"Shopping cart, " + count + (count === 1 ? " dataset" : " datasets")}>
      <FiShoppingCart size={19} aria-hidden="true" />
      {count > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-[color:var(--pl-button)] px-1 text-xs font-bold text-[color:var(--pl-button-text)]">{count}</span>}
    </Link>
  );
}

export function AddToCart({ slug, records = 0, className = "" }) {
  const cart = useCart();
  const [notice, setNotice] = useState("");
  const item = cart?.find((entry) => entry.slug === slug);
  const amount = Number(records) || 0;
  const inCart = item && (!amount || amount === item.records);
  if (inCart) return <Link className={className} href="/cart"><FiCheck aria-hidden="true" /> View cart</Link>;
  function add() {
    if (!item && cart?.length >= CART_LIMIT) {
      setNotice("Cart limit reached. Remove a dataset first.");
      return;
    }
    notify(item?"Cart quantity updated":"Dataset added to cart");
    updateCart((items) => items.some((entry) => entry.slug === slug)
      ? items.map((entry) => entry.slug === slug ? { slug, records: amount } : entry)
      : [...items, { slug, records: amount }]);
  }
  return <>
    <button type="button" className={className} onClick={add} disabled={!cart}><FiShoppingCart aria-hidden="true" /> {item ? "Update cart" : "Add to cart"}</button>
    {notice && <span className="text-sm" role="status">{notice} <Link href="/cart" className="pl-link">View cart</Link></span>}
  </>;
}

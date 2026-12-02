"use client";

import Link from "next/link";
import { useState } from "react";
import { lineKey, useStore } from "./store";
import ProductImage from "./ProductImage";
import { effectivePrice, getProductById } from "@/lib/products";
import { formatPrice } from "@/lib/site";

export default function CheckoutClient() {
  const { lines, hydrated, subtotal, setQty, removeLine } = useStore();
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const items = lines.flatMap((l) => { const p = getProductById(l.productId); return p ? [{ l, p }] : []; });

  async function proceed() {
    setBusy(true); setMsg(null);
    try {
      const res = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lines }) });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.url) { window.location.href = data.url; return; }
      setMsg(data.message ?? "Checkout could not be started.");
    } catch { setMsg("Checkout could not be started."); }
    setBusy(false);
  }

  if (!hydrated) return <div className="container-x py-24 text-silver">Loading your bag…</div>;

  if (items.length === 0) {
    return (
      <div className="container-x py-28 text-center">
        <p className="font-display text-4xl font-light">Your bag is empty.</p>
        <Link href="/shop" className="btn btn-primary mt-8">Continue shopping</Link>
      </div>
    );
  }

  return (
    <div className="container-x grid gap-14 py-14 lg:grid-cols-12 lg:py-20">
      <div className="lg:col-span-7">
        <div className="border border-silver/30 bg-rich p-6 text-sm leading-relaxed text-silver">
          <p className="label !text-ivory">Demo checkout</p>
          <p className="mt-3">No payment provider or shipping configuration is connected yet, so no order will be placed and no payment will be taken. This flow is integration-ready — see <code className="text-champagne">app/api/checkout/route.ts</code>.</p>
        </div>
        <form className="mt-10 grid gap-6 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); proceed(); }}>
          <h2 className="label sm:col-span-2">Contact &amp; delivery</h2>
          <input className="field sm:col-span-2" type="email" placeholder="Email" aria-label="Email" required />
          <input className="field" placeholder="First name" aria-label="First name" required />
          <input className="field" placeholder="Last name" aria-label="Last name" required />
          <input className="field sm:col-span-2" placeholder="Address" aria-label="Address" required />
          <input className="field" placeholder="City" aria-label="City" required />
          <input className="field" placeholder="Postal code" aria-label="Postal code" required />
          <div className="sm:col-span-2">
            <button type="submit" disabled={busy} className="btn btn-primary w-full sm:w-auto">{busy ? "Please wait…" : "Continue to payment"}</button>
            <p role="status" className="mt-4 text-sm text-champagne">{msg}</p>
          </div>
        </form>
      </div>

      <aside className="lg:col-span-5">
        <div className="grad-border bg-charcoal p-6 sm:p-8 lg:sticky lg:top-32">
          <h2 className="label">Order summary</h2>
          <ul className="mt-6 divide-y divide-warm/40">
            {items.map(({ l, p }) => (
              <li key={lineKey(l)} className="flex gap-4 py-5">
                <span className="relative block h-20 w-16 shrink-0 overflow-hidden"><ProductImage product={p} sizes="64px" /></span>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-lg leading-snug">{p.name}</p>
                  {l.option && <p className="text-xs text-silver">{l.option}</p>}
                  <div className="mt-2 flex items-center gap-3 text-xs text-silver">
                    <button aria-label="Decrease quantity" onClick={() => setQty(lineKey(l), l.qty - 1)} className="px-2 py-1 border border-warm hover:text-ivory">−</button>
                    <span className="tabular-nums">{l.qty}</span>
                    <button aria-label="Increase quantity" onClick={() => setQty(lineKey(l), l.qty + 1)} className="px-2 py-1 border border-warm hover:text-ivory">+</button>
                    <button onClick={() => removeLine(lineKey(l))} className="ml-2 underline hover:text-ivory">Remove</button>
                  </div>
                </div>
                <span className="text-sm tabular-nums">{formatPrice(effectivePrice(p) * l.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-3 border-t border-warm/50 pt-5 text-sm">
            <div className="flex justify-between"><dt className="text-silver">Subtotal</dt><dd className="tabular-nums">{formatPrice(subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-silver">Shipping</dt><dd className="text-silver">Calculated once configured</dd></div>
            <div className="flex justify-between border-t border-warm/50 pt-4 font-display text-2xl"><dt>Total</dt><dd className="tabular-nums">{formatPrice(subtotal)}</dd></div>
          </dl>
        </div>
      </aside>
    </div>
  );
}

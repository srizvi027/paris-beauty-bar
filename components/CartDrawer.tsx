"use client";

import Link from "next/link";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import { lineKey, useStore } from "./store";
import ProductImage from "./ProductImage";
import { effectivePrice, getProductById } from "@/lib/products";
import { formatPrice } from "@/lib/site";

export default function CartDrawer() {
  const { lines, cartOpen, setCartOpen, setQty, removeLine, subtotal, count } = useStore();
  const items = lines.flatMap((l) => {
    const p = getProductById(l.productId);
    return p ? [{ line: l, p }] : [];
  });
  const hasSample = items.some(({ p }) => p.placeholder);

  return (
    <div className={`fixed inset-0 z-[70] ${cartOpen ? "visible" : "invisible"}`} role="dialog" aria-modal="true" aria-label="Shopping cart" aria-hidden={!cartOpen}>
      <div className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-500 ${cartOpen ? "opacity-100" : "opacity-0"}`} onClick={() => setCartOpen(false)} />
      <aside className={`absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col border-l border-warm/60 bg-charcoal shadow-2xl transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] ${cartOpen ? "translate-x-0" : "translate-x-full"}`}>
                <header className="flex items-center justify-between border-b border-warm/50 px-6 py-5">
          <h2 className="font-display text-2xl font-light tracking-wide">Your bag <span className="text-silver">({count})</span></h2>
          <button type="button" onClick={() => setCartOpen(false)} aria-label="Close cart" className="p-2 text-silver transition-colors hover:text-ivory">
            <X size={20} strokeWidth={1.3} />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
            <ShoppingBag size={34} strokeWidth={1} className="text-silver" />
            <p className="font-display text-2xl font-light">Your bag is empty.</p>
            <p className="text-sm text-silver">Discover the essentials that bring every lash look together.</p>
            <Link href="/shop" onClick={() => setCartOpen(false)} className="btn btn-primary mt-2">Shop collection</Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
              {items.map(({ line, p }) => {
                const key = lineKey(line);
                return (
                  <li key={key} className="flex gap-4">
                    <Link href={`/product/${p.slug}`} onClick={() => setCartOpen(false)} className="relative block h-28 w-[88px] shrink-0 overflow-hidden">
                      <ProductImage product={p} sizes="90px" />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <Link href={`/product/${p.slug}`} onClick={() => setCartOpen(false)} className="block font-display text-lg leading-snug hover:text-champagne">{p.name}</Link>
                          {line.option && <p className="mt-0.5 text-xs text-silver">{line.option}</p>}
                          {p.placeholder && <p className="mt-1 text-[0.58rem] uppercase tracking-[0.2em] text-silver/60">Sample listing</p>}
                        </div>
                        <button type="button" onClick={() => removeLine(key)} aria-label={`Remove ${p.name}`} className="p-1 text-silver/70 transition-colors hover:text-ivory">
                          <X size={15} strokeWidth={1.4} />
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="flex items-center border border-warm">
                          <button type="button" aria-label="Decrease quantity" onClick={() => setQty(key, line.qty - 1)} className="p-2 text-silver hover:text-ivory"><Minus size={13} /></button>
                          <span className="w-8 text-center text-sm tabular-nums" aria-live="polite">{line.qty}</span>
                          <button type="button" aria-label="Increase quantity" onClick={() => setQty(key, line.qty + 1)} className="p-2 text-silver hover:text-ivory"><Plus size={13} /></button>
                        </div>
                        <span className="text-sm tabular-nums">{formatPrice(effectivePrice(p) * line.qty)}</span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <footer className="border-t border-warm/50 bg-rich px-6 pb-6 pt-5">
              <div className="flex items-baseline justify-between">
                <span className="label">Subtotal</span>
                <span className="font-display text-2xl tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-silver/70">
                Shipping and taxes are calculated at checkout.
                {hasSample && " Prices shown are sample prices."}
              </p>
              <div className="mt-5 grid gap-3">
                <Link href="/checkout" onClick={() => setCartOpen(false)} className="btn btn-primary w-full">Checkout</Link>
                <button type="button" onClick={() => setCartOpen(false)} className="btn btn-ghost w-full">Continue shopping</button>
              </div>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}

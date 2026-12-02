"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { useStore } from "./store";
import { Price } from "./ProductCard";
import { availabilityLabel, type Product } from "@/lib/products";

/** Options + quantity + add-to-cart. Shared by the quick-view modal and the product page. */
export default function PurchasePanel({ product, compact = false }: { product: Product; compact?: boolean }) {
  const { addToCart } = useStore();
  const [qty, setQty] = useState(1);
  const [selected, setSelected] = useState<Record<string, string>>(
    Object.fromEntries((product.options ?? []).map((o) => [o.name, o.values[0]])),
  );
  const soldOut = product.availability === "out-of-stock";
  const option = product.options?.length ? product.options.map((o) => selected[o.name]).join(" / ") : undefined;

  return (
    <div className="space-y-7">
      <div className="flex items-baseline gap-4">
        <Price product={product} className={compact ? "text-xl" : "text-2xl"} />
        <span className="text-[0.62rem] uppercase tracking-[0.22em] text-silver">{availabilityLabel[product.availability]}</span>
      </div>
      {product.placeholder && (
        <p className="border-l border-silver/50 pl-3 text-xs leading-relaxed text-silver">
          Sample price and stock status for demonstration. Replace with real inventory data before launch.
        </p>
      )}

      {product.options?.map((o) => (
        <fieldset key={o.name}>
          <legend className="label mb-3">{o.name}: <span className="text-ivory">{selected[o.name]}</span></legend>
          <div className="flex flex-wrap gap-2">
            {o.values.map((v) => {
              const on = selected[o.name] === v;
              return (
                <button
                  key={v} type="button" aria-pressed={on}
                  onClick={() => setSelected((s) => ({ ...s, [o.name]: v }))}
                  className={`border px-4 py-2.5 text-xs uppercase tracking-[0.16em] transition-colors ${on ? "border-ivory bg-ivory text-ink" : "border-warm text-silver hover:border-silver hover:text-ivory"}`}
                >
                  {v}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}

      <div className="flex items-stretch gap-3">
        <div className="flex items-center border border-warm">
          <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3.5 text-silver hover:text-ivory"><Minus size={14} /></button>
          <span className="w-9 text-center text-sm tabular-nums" aria-live="polite">{qty}</span>
          <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(99, q + 1))} className="px-3.5 text-silver hover:text-ivory"><Plus size={14} /></button>
        </div>
        <button type="button" disabled={soldOut} onClick={() => addToCart(product, qty, option)} className="btn btn-primary flex-1">
          {soldOut ? "Sold out" : "Add to cart"}
        </button>
      </div>
    </div>
  );
}

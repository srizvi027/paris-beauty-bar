"use client";

import Link from "next/link";
import { Eye, Plus } from "lucide-react";
import ProductImage from "./ProductImage";
import { useStore } from "./store";
import { availabilityLabel, getCategory, type Product } from "@/lib/products";
import { formatPrice } from "@/lib/site";

export function Price({ product, className = "" }: { product: Product; className?: string }) {
  return (
    <span className={`tabular-nums ${className}`}>
      {product.salePrice != null ? (
        <>
          <span className="text-ivory">{formatPrice(product.salePrice)}</span>
          <span className="ml-2 text-silver/60 line-through">{formatPrice(product.price)}</span>
        </>
      ) : (
        <span className="text-ivory">{formatPrice(product.price)}</span>
      )}
    </span>
  );
}

export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { addToCart, setQuickView } = useStore();
  const soldOut = product.availability === "out-of-stock";
  const cat = getCategory(product.category);

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Link href={`/product/${product.slug}`} aria-label={product.name} className="absolute inset-0 block">
          <ProductImage product={product} priority={priority} />
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {product.placeholder && (
            <span className="bg-ink/80 px-2.5 py-1 text-[0.58rem] uppercase tracking-[0.22em] text-silver backdrop-blur">Sample listing</span>
          )}
          {product.salePrice != null && (
            <span className="bg-ivory px-2.5 py-1 text-[0.58rem] uppercase tracking-[0.22em] text-ink">Sale</span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setQuickView(product)}
          className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-2 bg-ink/85 py-3.5 text-[0.66rem] uppercase tracking-[0.24em] text-ivory backdrop-blur transition-transform duration-500 ease-out group-hover:translate-y-0 focus-visible:translate-y-0 max-lg:translate-y-0"
        >
          <Eye size={14} strokeWidth={1.4} /> Quick view
        </button>
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-center justify-between gap-3">
          <span className="label !text-[0.6rem]">{cat?.title}</span>
          <span className={`text-[0.6rem] uppercase tracking-[0.2em] ${soldOut ? "text-silver/50" : "text-silver"}`}>
            {availabilityLabel[product.availability]}
          </span>
        </div>
        <Link href={`/product/${product.slug}`} className="mt-2 font-display text-[1.45rem] font-normal leading-tight transition-colors hover:text-champagne">
          {product.name}
        </Link>
        <p className="mt-1.5 line-clamp-2 text-[0.82rem] leading-relaxed text-silver">{product.shortDescription}</p>
        <div className="mt-4 flex items-center justify-between gap-4 pt-1">
          <Price product={product} className="text-sm" />
          <button
            type="button"
            onClick={() => addToCart(product)}
            disabled={soldOut}
            className="btn btn-ghost !px-4 !py-2.5 !text-[0.62rem]"
          >
            <Plus size={13} strokeWidth={1.6} /> {soldOut ? "Sold out" : "Add to cart"}
          </button>
        </div>
      </div>
    </article>
  );
}

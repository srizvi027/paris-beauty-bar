"use client";

import { useState } from "react";
import ProductImage from "./ProductImage";
import type { Product } from "@/lib/products";

export default function Gallery({ product, priority = false, sizes = "(min-width:1024px) 50vw, 100vw" }: { product: Product; priority?: boolean; sizes?: string }) {
  const [i, setI] = useState(0);
  const thumbs = product.images.length > 1 ? product.images : [];
  return (
    <div className="flex flex-col gap-3 sm:flex-row-reverse">
      <div className="relative aspect-[4/5] flex-1 overflow-hidden">
        <ProductImage key={i} product={product} index={i} priority={priority} sizes={sizes} className="animate-fade" />
      </div>
      {thumbs.length > 0 && (
        <div className="no-scrollbar flex gap-3 overflow-x-auto sm:w-20 sm:flex-col sm:overflow-visible">
          {thumbs.map((_, idx) => (
            <button
              key={idx} type="button" aria-label={`View image ${idx + 1}`} aria-current={idx === i}
              onClick={() => setI(idx)}
              className={`relative aspect-[4/5] w-16 shrink-0 overflow-hidden border transition-colors sm:w-full ${idx === i ? "border-silver" : "border-transparent opacity-60 hover:opacity-100"}`}
            >
              <ProductImage product={product} index={idx} sizes="80px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

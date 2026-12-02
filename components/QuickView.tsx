"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { useStore } from "./store";
import Gallery from "./Gallery";
import PurchasePanel from "./PurchasePanel";
import { getCategory } from "@/lib/products";

export default function QuickView() {
  const { quickView: p, setQuickView } = useStore();
  const open = !!p;
  return (
    <div className={`fixed inset-0 z-[75] ${open ? "visible" : "invisible"}`} role="dialog" aria-modal="true" aria-label="Quick view" aria-hidden={!open}>
      <div className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`} onClick={() => setQuickView(null)} />
      <div className="absolute inset-0 flex items-end justify-center overflow-y-auto sm:items-center sm:p-6">
        <div className={`grad-border relative my-auto w-full max-w-5xl bg-charcoal transition-all duration-500 ease-[cubic-bezier(.2,.7,.2,1)] max-sm:max-h-[92vh] max-sm:overflow-y-auto ${open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
          <button type="button" onClick={() => setQuickView(null)} aria-label="Close quick view" className="absolute right-3 top-3 z-10 bg-ink/60 p-2 text-silver hover:text-ivory"><X size={20} strokeWidth={1.3} /></button>
          {p && (
            <div className="grid gap-8 p-5 sm:p-8 md:grid-cols-2 md:gap-12">
              <Gallery key={p.id} product={p} sizes="(min-width:768px) 40vw, 90vw" />
              <div className="flex flex-col justify-center">
                <span className="label">{getCategory(p.category)?.title}</span>
                <h2 className="display mt-3 text-4xl sm:text-5xl">{p.name}</h2>
                <p className="mt-4 text-sm leading-relaxed text-silver">{p.description}</p>
                <div className="mt-7"><PurchasePanel key={p.id} product={p} compact /></div>
                <Link href={`/product/${p.slug}`} onClick={() => setQuickView(null)} className="link-underline mt-8 self-start text-silver">View full details</Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

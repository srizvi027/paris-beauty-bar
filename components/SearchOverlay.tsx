"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { useStore } from "./store";
import ProductImage from "./ProductImage";
import { Price } from "./ProductCard";
import { products, searchProducts } from "@/lib/products";

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore();
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (searchOpen) setTimeout(() => inputRef.current?.focus(), 80);
    else setQ("");
  }, [searchOpen]);

  const results = useMemo(() => (q.trim() ? searchProducts(q).slice(0, 5) : products.filter((p) => p.featured).slice(0, 4)), [q]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    router.push(q.trim() ? `/shop?q=${encodeURIComponent(q.trim())}` : "/shop");
  };

  return (
    <div className={`fixed inset-0 z-[80] transition-all duration-500 ${searchOpen ? "visible opacity-100" : "invisible opacity-0"}`} role="dialog" aria-modal="true" aria-label="Search" aria-hidden={!searchOpen}>
      <div className="absolute inset-0 bg-grad-charcoal" />
      <div className="container-x relative flex h-full flex-col pt-6 sm:pt-10">
        <div className="flex justify-end">
          <button type="button" onClick={() => setSearchOpen(false)} aria-label="Close search" className="p-2 text-silver hover:text-ivory"><X size={24} strokeWidth={1.2} /></button>
        </div>
        <form onSubmit={submit} className="mx-auto mt-6 w-full max-w-3xl">
          <label htmlFor="site-search" className="label">Search the collection</label>
          <div className="mt-3 flex items-center gap-4 border-b border-silver/60 pb-3">
            <Search size={22} strokeWidth={1.2} className="text-silver" />
            <input
              id="site-search" ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)}
              placeholder="Trays, aftercare, tweezers…" autoComplete="off"
              className="w-full bg-transparent font-display text-3xl font-light placeholder:text-warm focus:outline-none sm:text-5xl"
            />
          </div>
        </form>

        <div className="mx-auto mt-10 w-full max-w-3xl flex-1 overflow-y-auto pb-10">
          <p className="label mb-5">{q.trim() ? `${results.length} result${results.length === 1 ? "" : "s"}` : "Featured"}</p>
          {q.trim() && results.length === 0 && <p className="text-silver">Nothing matched “{q}”. Try a different word.</p>}
          <ul className="divide-y divide-warm/40">
            {results.map((p) => (
              <li key={p.id}>
                <Link href={`/product/${p.slug}`} onClick={() => setSearchOpen(false)} className="group flex items-center gap-5 py-4">
                  <span className="relative block h-20 w-16 shrink-0 overflow-hidden"><ProductImage product={p} sizes="64px" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-display text-xl group-hover:text-champagne">{p.name}</span>
                    <span className="block truncate text-xs text-silver">{p.shortDescription}</span>
                  </span>
                  <Price product={p} className="text-sm" />
                </Link>
              </li>
            ))}
          </ul>
          {q.trim() && results.length > 0 && (
            <Link href={`/shop?q=${encodeURIComponent(q.trim())}`} onClick={() => setSearchOpen(false)} className="link-underline mt-8 inline-flex items-center gap-2 text-silver">
              View all results <ArrowRight size={14} />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

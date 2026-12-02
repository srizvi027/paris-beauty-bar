"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import ProductCard from "./ProductCard";
import { categories, effectivePrice, products, searchProducts } from "@/lib/products";

type Sort = "featured" | "price-asc" | "price-desc" | "name";

export default function ShopClient() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const category = params.get("category") ?? "all";
  const urlQ = params.get("q") ?? "";
  const [q, setQ] = useState(urlQ);
  const [sort, setSort] = useState<Sort>("featured");

  useEffect(() => setQ(urlQ), [urlQ]);

  const update = (next: { category?: string; q?: string }) => {
    const sp = new URLSearchParams(params.toString());
    if (next.category !== undefined) {
      if (next.category === "all") sp.delete("category");
      else sp.set("category", next.category);
    }
    if (next.q !== undefined) {
      if (next.q) sp.set("q", next.q);
      else sp.delete("q");
    }
    const qs = sp.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  // debounce search → URL
  useEffect(() => {
    if (q === urlQ) return;
    const t = setTimeout(() => update({ q }), 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const list = useMemo(() => {
    let l = searchProducts(q);
    if (category !== "all") l = l.filter((p) => p.category === category);
    const s = [...l];
    if (sort === "price-asc") s.sort((a, b) => effectivePrice(a) - effectivePrice(b));
    if (sort === "price-desc") s.sort((a, b) => effectivePrice(b) - effectivePrice(a));
    if (sort === "name") s.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "featured") s.sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    return s;
  }, [q, category, sort]);

  const pill = (active: boolean) =>
    `whitespace-nowrap border px-5 py-2.5 text-[0.66rem] uppercase tracking-[0.2em] transition-colors ${active ? "border-ivory bg-ivory text-ink" : "border-warm text-silver hover:border-silver hover:text-ivory"}`;

  return (
    <div className="container-x py-12 lg:py-16">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:px-0" role="tablist" aria-label="Categories">
          <button className={pill(category === "all")} onClick={() => update({ category: "all" })}>All</button>
          {categories.map((c) => (
            <button key={c.slug} className={pill(category === c.slug)} onClick={() => update({ category: c.slug })}>{c.title}</button>
          ))}
        </div>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
          <div className="relative flex-1 sm:w-64">
            <Search size={16} strokeWidth={1.3} className="absolute left-0 top-1/2 -translate-y-1/2 text-silver" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" aria-label="Search products" className="field !pl-7 !pr-7" />
            {q && <button type="button" aria-label="Clear search" onClick={() => setQ("")} className="absolute right-0 top-1/2 -translate-y-1/2 text-silver hover:text-ivory"><X size={15} /></button>}
          </div>
          <label className="flex items-center gap-3 text-[0.66rem] uppercase tracking-[0.2em] text-silver">
            Sort
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="border-b border-warm bg-transparent py-3 text-sm normal-case tracking-normal text-ivory outline-none focus:border-silver">
              <option className="bg-charcoal" value="featured">Featured</option>
              <option className="bg-charcoal" value="price-asc">Price: low to high</option>
              <option className="bg-charcoal" value="price-desc">Price: high to low</option>
              <option className="bg-charcoal" value="name">Name</option>
            </select>
          </label>
        </div>
      </div>

      <p className="mt-8 text-xs text-silver" aria-live="polite">{list.length} product{list.length === 1 ? "" : "s"}{q ? ` for “${q}”` : ""}</p>

      {list.length === 0 ? (
        <div className="py-28 text-center">
          <p className="font-display text-3xl font-light">Nothing found.</p>
          <button type="button" className="btn btn-ghost mt-8" onClick={() => { setQ(""); router.replace(pathname); }}>Clear filters</button>
        </div>
      ) : (
        <div className="mt-8 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p, i) => <ProductCard key={p.id} product={p} priority={i < 4} />)}
        </div>
      )}
      <p className="mt-16 border-t border-warm/40 pt-6 text-xs text-silver/60">Sample listings are placeholders for demonstration — replace with real inventory in lib/products.ts.</p>
    </div>
  );
}

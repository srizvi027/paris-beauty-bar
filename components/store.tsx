"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { effectivePrice, getProductById, type Product } from "@/lib/products";

export type CartLine = { productId: string; option?: string; qty: number };
export const lineKey = (l: { productId: string; option?: string }) => `${l.productId}|${l.option ?? ""}`;

type Store = {
  lines: CartLine[];
  hydrated: boolean;
  count: number;
  subtotal: number;
  addToCart: (p: Product, qty?: number, option?: string) => void;
  setQty: (key: string, qty: number) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
  quickView: Product | null;
  setQuickView: (p: Product | null) => void;
};

const Ctx = createContext<Store | null>(null);
const STORAGE_KEY = "pbb-cart-v1";

export function StoreProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);

  // Persistent cart (per-browser)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartLine[];
        if (Array.isArray(parsed)) {
          setLines(parsed.filter((l) => l && getProductById(l.productId) && l.qty > 0));
        }
      }
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {}
  }, [lines, hydrated]);

  // Sync across tabs
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try { setLines(JSON.parse(e.newValue)); } catch {}
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // Lock page scroll when an overlay is open
  const anyOpen = cartOpen || searchOpen || menuOpen || !!quickView;
  useEffect(() => {
    document.documentElement.style.overflow = anyOpen ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [anyOpen]);

  // Escape closes overlays
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setCartOpen(false); setSearchOpen(false); setMenuOpen(false); setQuickView(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const addToCart = useCallback((p: Product, qty = 1, option?: string) => {
    if (p.availability === "out-of-stock") return;
    const opt = option ?? p.options?.[0]?.values[0];
    setLines((prev) => {
      const key = lineKey({ productId: p.id, option: opt });
      const found = prev.find((l) => lineKey(l) === key);
      if (found) return prev.map((l) => (lineKey(l) === key ? { ...l, qty: Math.min(99, l.qty + qty) } : l));
      return [...prev, { productId: p.id, option: opt, qty }];
    });
    setQuickView(null);
    setCartOpen(true);
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setLines((prev) =>
      qty <= 0 ? prev.filter((l) => lineKey(l) !== key) : prev.map((l) => (lineKey(l) === key ? { ...l, qty: Math.min(99, qty) } : l)),
    );
  }, []);
  const removeLine = useCallback((key: string) => setLines((prev) => prev.filter((l) => lineKey(l) !== key)), []);
  const clearCart = useCallback(() => setLines([]), []);

  const { count, subtotal } = useMemo(() => {
    let c = 0, s = 0;
    for (const l of lines) {
      const p = getProductById(l.productId);
      if (!p) continue;
      c += l.qty;
      s += effectivePrice(p) * l.qty;
    }
    return { count: c, subtotal: Math.round(s * 100) / 100 };
  }, [lines]);

  const value: Store = {
    lines, hydrated, count, subtotal, addToCart, setQty, removeLine, clearCart,
    cartOpen, setCartOpen, searchOpen, setSearchOpen, menuOpen, setMenuOpen, quickView, setQuickView,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore must be used inside <StoreProvider>");
  return v;
}

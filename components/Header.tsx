"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Search, ShoppingBag, User, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { useStore } from "./store";
import { siteConfig } from "@/lib/site";
import InstagramIcon from "./Instagram";

export default function Header() {
  const pathname = usePathname();
  const { count, setCartOpen, setSearchOpen, menuOpen, setMenuOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname, setMenuOpen]);

  const solid = scrolled || !isHome || menuOpen;

  const isActive = (href: string) => {
    const [path, query] = href.split("?");
    if (path === "/") return pathname === "/";
    if (query) return false;
    return pathname === path || pathname.startsWith(path + "/");
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40">
        <div
          className={`overflow-hidden bg-grad-metal text-center transition-all duration-500 ${scrolled ? "max-h-0" : "max-h-10"}`}
        >
          <p className="py-2.5 text-[0.6rem] font-medium uppercase tracking-[0.34em] text-ink">{siteConfig.announcement}</p>
        </div>

        <div
          className={`transition-all duration-500 ${solid ? "border-b border-warm/50 bg-charcoal/95 backdrop-blur-md" : "border-b border-transparent bg-gradient-to-b from-ink/70 to-transparent backdrop-blur-[2px]"}`}
        >
          <div className="container-x grid h-[68px] grid-cols-[1fr_auto_1fr] items-center gap-4 lg:h-20">
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="-ml-2 p-2 lg:hidden"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? <X size={21} strokeWidth={1.3} /> : <Menu size={21} strokeWidth={1.3} />}
              </button>
              <Logo height={100} className="max-lg:hidden" />
            </div>

            <div className="lg:hidden"><Logo height={100} /></div>

            <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex lg:col-start-2 lg:row-start-1">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`group relative py-2 text-[0.68rem] uppercase tracking-[0.26em] transition-colors ${isActive(item.href) ? "text-ivory" : "text-silver hover:text-ivory"}`}
                >
                  {item.label}
                  <span className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-grad-metal transition-transform duration-500 ${isActive(item.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                </Link>
              ))}
            </nav>

            <div className="flex items-center justify-end gap-1 sm:gap-2 lg:col-start-3">
              <button type="button" className="p-2.5 transition-colors hover:text-champagne" aria-label="Search" onClick={() => setSearchOpen(true)}>
                <Search size={19} strokeWidth={1.3} />
              </button>
              <Link href="/account" className="p-2.5 transition-colors hover:text-champagne max-sm:hidden" aria-label="Account">
                <User size={19} strokeWidth={1.3} />
              </Link>
              <button type="button" className="relative p-2.5 transition-colors hover:text-champagne" aria-label={`Open cart, ${count} items`} onClick={() => setCartOpen(true)}>
                <ShoppingBag size={19} strokeWidth={1.3} />
                {count > 0 && (
                  <span className="absolute right-0 top-0.5 flex h-[17px] min-w-[17px] items-center justify-center bg-ivory px-1 text-[0.6rem] font-semibold text-ink" aria-hidden="true">
                    {count}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-30 bg-grad-charcoal transition-all duration-500 lg:hidden ${menuOpen ? "visible opacity-100" : "invisible opacity-0"}`} aria-hidden={!menuOpen}>
        <nav className="flex h-full flex-col justify-between px-6 pb-10 pt-32">
          <ul className="space-y-1">
            {siteConfig.nav.map((item, i) => (
              <li key={item.label} style={{ transitionDelay: menuOpen ? `${120 + i * 60}ms` : "0ms" }} className={`transition-all duration-700 ${menuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
                <Link href={item.href} onClick={() => setMenuOpen(false)} className="flex items-baseline justify-between border-b border-warm/40 py-4 font-display text-[2.1rem] font-light uppercase tracking-wide">
                  {item.label}
                  <span className="text-xs text-silver">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="space-y-5">
            <div className="flex items-center gap-6 text-[0.7rem] uppercase tracking-[0.24em] text-silver">
              <Link href="/account" onClick={() => setMenuOpen(false)} className="flex items-center gap-2"><User size={16} strokeWidth={1.3} /> Account</Link>
              <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2"><InstagramIcon size={16} /> Instagram</a>
            </div>
            <p className="label !text-[0.6rem]">Beauty in every detail.</p>
          </div>
        </nav>
      </div>
    </>
  );
}

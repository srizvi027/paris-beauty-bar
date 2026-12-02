/**
 * Central site configuration. Edit everything the owner needs to confirm here.
 * Anything set to `null` renders as a clearly-labelled placeholder in the UI.
 */
export const siteConfig = {
  name: "Paris Beauty Bar",
  tagline: "Premium Lash Supplies & Aftercare",
  description:
    "Premium lash supplies and aftercare essentials, thoughtfully selected for lash artists and lash lovers.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  instagramUrl: "https://www.instagram.com/_parisbeautybar/",
  instagramHandle: "_parisbeautybar",
  /** ISO 4217 code used for all price formatting. Confirm with the owner. */
  currency: "USD",
  locale: "en-US",
  logo: { src: "/images/logo1.png", width: 998, height: 998 },
  announcement: "PREMIUM LASH SUPPLIES FOR EVERY ARTIST",
  /** Contact details were not supplied — fill these in. */
  contact: {
    email: null as string | null,
    phone: null as string | null,
    address: null as string | null,
    hours: null as string | null,
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "Lash Supplies", href: "/shop?category=lash-supplies" },
    { label: "Aftercare", href: "/shop?category=lash-aftercare" },
    { label: "About", href: "/about" },
  ],
  images: {
    heroFull: "/images/product-full.jpg",
    heroBackground: "/images/beauty.jpg",
    center: "/images/product-center.jpg",
    left: "/images/product-left.jpg",
    detail: "/images/product-detail.jpg",
  },
};

export function formatPrice(amount: number) {
  return new Intl.NumberFormat(siteConfig.locale, {
    style: "currency",
    currency: siteConfig.currency,
  }).format(amount);
}

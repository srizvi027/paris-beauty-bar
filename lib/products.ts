/**
 * Central product + category data. Update this file (or replace with a CMS / Shopify fetch)
 * and every page, filter, search and cart line updates automatically.
 *
 * IMPORTANT: Only "Professional Lash Essentials" is based on supplied brand material.
 * Everything flagged `placeholder: true` is SAMPLE data (names, prices, stock) to demonstrate
 * the shopping experience. Replace with real inventory before launch.
 */
import { siteConfig } from "./site";

export type Availability = "in-stock" | "low-stock" | "out-of-stock" | "preorder";

export type Category = {
  slug: string;
  title: string;
  description: string;
  /** Optional category image. If omitted an on-brand artwork tile is used. */
  image?: string;
};

export type ProductOption = { name: string; values: string[] };

export type Product = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  salePrice?: number;
  category: Category["slug"];
  availability: Availability;
  images: string[];
  options?: ProductOption[];
  details?: string[];
  usage?: string[];
  featured?: boolean;
  /** true = sample data, not real inventory */
  placeholder: boolean;
};

export const categories: Category[] = [
  {
    slug: "lash-supplies",
    title: "Lash Supplies",
    description: "Trays and core supplies for the artist's table.",
    image: siteConfig.images.center,
  },
  {
    slug: "lash-aftercare",
    title: "Lash Aftercare",
    description: "Aftercare essentials for lash lovers.",
  },
  {
    slug: "lash-accessories",
    title: "Lash Accessories",
    description: "The small tools that finish every set.",
    image: siteConfig.images.detail,
  },
  {
    slug: "artist-essentials",
    title: "Artist Essentials",
    description: "Everything a working lash artist reaches for.",
    image: siteConfig.images.left,
  },
];

export const products: Product[] = [
  {
    id: "pbb-001",
    slug: "professional-lash-essentials",
    name: "Professional Lash Essentials",
    shortDescription: "Premium lash trays for lash artists — 0.03 D curl mix.",
    description:
      "Professional lash essentials from Paris Beauty Bar, presented in the signature black tray with the 0.03 D curl mix shown on the packaging. Replace this copy with the owner's own product description.",
    price: 24,
    category: "lash-supplies",
    availability: "in-stock",
    images: [
      siteConfig.images.center,
      siteConfig.images.heroFull,
      siteConfig.images.detail,
      siteConfig.images.left,
    ],
    options: [{ name: "Style", values: ["0.03 D Curl Mix"] }],
    details: [
      "Tray label: 0.03 D curl · Mix",
      "Signature Paris Beauty Bar black tray with clear lid",
      "Add lengths, thicknesses and curl options here once confirmed",
    ],
    usage: ["Usage instructions have not been supplied yet — add them here."],
    featured: true,
    placeholder: true, // name + photo are real; price is a sample
  },
  {
    id: "pbb-s02",
    slug: "lash-tray-sample-style",
    name: "Lash Tray — Sample Style",
    shortDescription: "Placeholder listing for a second tray style.",
    description: "Sample product. Replace with a real tray style, description and photography.",
    price: 24,
    category: "lash-supplies",
    availability: "in-stock",
    images: [],
    options: [{ name: "Style", values: ["Style A", "Style B"] }],
    featured: true,
    placeholder: true,
  },
  {
    id: "pbb-s03",
    slug: "lash-cleanser-sample",
    name: "Lash Cleanser — Sample",
    shortDescription: "Placeholder aftercare listing.",
    description: "Sample product. Replace with the real aftercare product details.",
    price: 18,
    category: "lash-aftercare",
    availability: "in-stock",
    images: [],
    usage: ["Aftercare instructions have not been supplied yet — add them here."],
    featured: true,
    placeholder: true,
  },
  {
    id: "pbb-s04",
    slug: "lash-brush-set-sample",
    name: "Lash Brush Set — Sample",
    shortDescription: "Placeholder aftercare accessory listing.",
    description: "Sample product. Replace with the real product details.",
    price: 9,
    salePrice: 7,
    category: "lash-aftercare",
    availability: "low-stock",
    images: [],
    featured: true,
    placeholder: true,
  },
  {
    id: "pbb-s05",
    slug: "precision-tweezers-sample",
    name: "Precision Tweezers — Sample",
    shortDescription: "Placeholder accessory listing.",
    description: "Sample product. Replace with the real product details.",
    price: 32,
    category: "lash-accessories",
    availability: "in-stock",
    images: [],
    placeholder: true,
  },
  {
    id: "pbb-s06",
    slug: "lash-mapping-pads-sample",
    name: "Lash Mapping Pads — Sample",
    shortDescription: "Placeholder accessory listing.",
    description: "Sample product. Replace with the real product details.",
    price: 12,
    category: "lash-accessories",
    availability: "preorder",
    images: [],
    placeholder: true,
  },
  {
    id: "pbb-s07",
    slug: "artist-essentials-kit-sample",
    name: "Artist Essentials Kit — Sample",
    shortDescription: "Placeholder kit listing.",
    description: "Sample product. Replace with the real kit contents and details.",
    price: 68,
    category: "artist-essentials",
    availability: "in-stock",
    images: [],
    placeholder: true,
  },
  {
    id: "pbb-s08",
    slug: "lash-storage-case-sample",
    name: "Lash Storage Case — Sample",
    shortDescription: "Placeholder artist essentials listing.",
    description: "Sample product. Replace with the real product details.",
    price: 28,
    category: "artist-essentials",
    availability: "out-of-stock",
    images: [],
    placeholder: true,
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getProductById = (id: string) => products.find((p) => p.id === id);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const effectivePrice = (p: Product) => p.salePrice ?? p.price;

export const availabilityLabel: Record<Availability, string> = {
  "in-stock": "In stock",
  "low-stock": "Low stock",
  "out-of-stock": "Sold out",
  preorder: "Pre-order",
};

export function searchProducts(query: string, list: Product[] = products) {
  const q = query.trim().toLowerCase();
  if (!q) return list;
  const terms = q.split(/\s+/);
  return list.filter((p) => {
    const hay = [p.name, p.shortDescription, p.description, getCategory(p.category)?.title ?? ""]
      .join(" ")
      .toLowerCase();
    return terms.every((t) => hay.includes(t));
  });
}

export function relatedProducts(p: Product, n = 4) {
  const same = products.filter((x) => x.id !== p.id && x.category === p.category);
  const rest = products.filter((x) => x.id !== p.id && x.category !== p.category);
  return [...same, ...rest].slice(0, n);
}

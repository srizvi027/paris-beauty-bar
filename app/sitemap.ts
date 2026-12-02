import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  return [
    { url: base }, { url: `${base}/shop` }, { url: `${base}/about` },
    ...products.map((p) => ({ url: `${base}/product/${p.slug}` })),
  ];
}

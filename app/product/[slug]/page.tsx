import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import PurchasePanel from "@/components/PurchasePanel";
import ProductCard from "@/components/ProductCard";
import { getCategory, getProduct, products, relatedProducts } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.shortDescription,
    openGraph: { title: p.name, description: p.shortDescription, images: p.images[0] ? [p.images[0]] : undefined },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const cat = getCategory(p.category);
  const related = relatedProducts(p);

  return (
    <>
      <div className="container-x pt-32 sm:pt-40">
        <nav aria-label="Breadcrumb" className="mb-8 text-[0.66rem] uppercase tracking-[0.2em] text-silver">
          <Link href="/shop" className="hover:text-ivory">Shop</Link> <span className="mx-2 text-warm">/</span>
          <Link href={`/shop?category=${p.category}`} className="hover:text-ivory">{cat?.title}</Link> <span className="mx-2 text-warm">/</span>
          <span className="text-ivory">{p.name}</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7"><Gallery product={p} priority /></div>
          <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
            <span className="label">{cat?.title}</span>
            <h1 className="display mt-4 text-5xl sm:text-6xl">{p.name}</h1>
            <p className="mt-6 leading-relaxed text-silver">{p.description}</p>
            <div className="mt-9"><PurchasePanel product={p} /></div>

            <div className="mt-12 divide-y divide-warm/40 border-y border-warm/40">
              {p.details && (
                <details className="group py-5" open>
                  <summary className="label flex cursor-pointer list-none items-center justify-between !text-ivory">Product information <span className="text-silver transition-transform group-open:rotate-45">+</span></summary>
                  <ul className="mt-4 space-y-2 text-sm text-silver">{p.details.map((d) => <li key={d}>{d}</li>)}</ul>
                </details>
              )}
              {p.usage && (
                <details className="group py-5">
                  <summary className="label flex cursor-pointer list-none items-center justify-between !text-ivory">Usage &amp; aftercare <span className="text-silver transition-transform group-open:rotate-45">+</span></summary>
                  <ul className="mt-4 space-y-2 text-sm text-silver">{p.usage.map((d) => <li key={d}>{d}</li>)}</ul>
                </details>
              )}
              <details className="group py-5">
                <summary className="label flex cursor-pointer list-none items-center justify-between !text-ivory">Shipping &amp; returns <span className="text-silver transition-transform group-open:rotate-45">+</span></summary>
                <p className="mt-4 text-sm text-silver">Shipping and returns details have not been supplied yet. <Link href="/info/shipping-returns" className="underline">See the policy page</Link>.</p>
              </details>
            </div>
          </div>
        </div>
      </div>

      <section className="container-x py-24 lg:py-32" aria-labelledby="rel-h">
        <h2 id="rel-h" className="display text-4xl sm:text-5xl">YOU MAY ALSO <span className="italic metal-text">LOVE.</span></h2>
        <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((r) => <ProductCard key={r.id} product={r} />)}
        </div>
      </section>
    </>
  );
}

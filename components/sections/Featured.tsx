import Link from "next/link";
import Reveal from "../Reveal";
import ProductCard from "../ProductCard";
import { products } from "@/lib/products";

export default function Featured() {
  const list = products.filter((p) => p.featured).slice(0, 4);
  return (
    <section id="artists-edit" className="scroll-mt-24 bg-ink py-24 lg:py-36" aria-labelledby="edit-h">
      <div className="container-x">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="label">Featured products</p>
            <h2 id="edit-h" className="display mt-5 text-5xl sm:text-7xl">THE ARTIST&rsquo;S <span className="italic metal-text">EDIT.</span></h2>
          </div>
          <Link href="/shop" className="link-underline text-silver hover:text-ivory">View all products</Link>
        </Reveal>

        <div className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p, i) => (
            <Reveal key={p.id} delay={i * 100}><ProductCard product={p} /></Reveal>
          ))}
        </div>
        <p className="mt-14 border-t border-warm/40 pt-6 text-xs text-silver/60">
          Demo content: only the Professional Lash Essentials photography is supplied. Other listings, prices and stock statuses are samples.
        </p>
      </div>
    </section>
  );
}

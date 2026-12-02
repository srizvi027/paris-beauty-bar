import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../Reveal";
import LashArt from "../LashArt";
import { categories } from "@/lib/products";

// Mixed editorial grid: different spans/heights instead of repeating identical cards.
const layout = [
  "lg:col-span-7 lg:row-span-2 aspect-[4/5] lg:aspect-auto lg:min-h-[640px]",
  "lg:col-span-5 aspect-[5/4] lg:aspect-auto lg:min-h-[310px]",
  "lg:col-span-5 aspect-[5/4] lg:aspect-auto lg:min-h-[310px]",
  "lg:col-span-12 aspect-[16/9] lg:aspect-auto lg:min-h-[340px]",
];

export default function Categories() {
  return (
    <section className="bg-rich py-24 lg:py-36" aria-labelledby="cat-h">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="label">Shop by category</p>
          <h2 id="cat-h" className="display mt-5 text-4xl sm:text-6xl">YOUR LASH ESSENTIALS, <span className="italic metal-text">ALL IN ONE PLACE.</span></h2>
        </Reveal>

        <div className="mt-16 grid gap-4 lg:grid-cols-12 lg:gap-5">
          {categories.slice(0, 4).map((c, i) => (
            <Reveal key={c.slug} delay={i * 90} className={`relative ${layout[i]}`}>
              <Link href={`/shop?category=${c.slug}`} className="group absolute inset-0 block overflow-hidden bg-grad-soft">
                {c.image ? (
                  <Image src={c.image} alt="" fill sizes="(min-width:1024px) 55vw, 100vw" className="zoom-img object-cover opacity-90" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <LashArt className="zoom-img w-2/3 max-w-sm opacity-80" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 sm:p-9">
                  <div>
                    <h3 className="font-display text-3xl font-light uppercase tracking-wide sm:text-4xl">{c.title}</h3>
                    <p className="mt-2 max-w-xs text-sm text-silver">{c.description}</p>
                    <span className="link-underline mt-5 text-ivory">Shop now</span>
                  </div>
                  <ArrowUpRight className="shrink-0 text-silver transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ivory" strokeWidth={1.2} size={30} />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-silver/60">Categories are suggestions — edit them in lib/products.ts and only publish those the owner confirms.</p>
      </div>
    </section>
  );
}

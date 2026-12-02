import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-grad-charcoal">
      <Image
        src={siteConfig.images.heroBackground}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(31,29,28,0.92)_0%,rgba(31,29,28,0.72)_38%,rgba(31,29,28,0.18)_75%,rgba(31,29,28,0.38)_100%)]" />
      {/* subtle metallic lighting */}
      <div className="animate-drift pointer-events-none absolute -right-[10%] top-[8%] -z-10 h-[70vh] w-[60vw] rounded-full bg-[radial-gradient(closest-side,rgba(171,169,170,0.12),transparent)] blur-2xl" />
      <div className="pointer-events-none absolute -left-[15%] bottom-0 -z-10 h-[50vh] w-[45vw] bg-[radial-gradient(closest-side,rgba(74,70,70,0.35),transparent)]" />

      <div className="container-x grid min-h-[100svh] items-center gap-12 pb-20 pt-40 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-44">
        <div className="lg:col-span-7 xl:col-span-7">
          <p className="label animate-rise" style={{ animationDelay: "150ms" }}>Paris Beauty Bar • Lash Supplies</p>
          <h1 className="display mt-7 text-[3.2rem] sm:text-7xl xl:text-[6.6rem]">
            <span className="animate-rise block" style={{ animationDelay: "300ms" }}>ELEVATE YOUR</span>
            <span className="animate-rise block" style={{ animationDelay: "480ms" }}><span className="metal-text italic">LASH ARTISTRY.</span></span>
          </h1>
          <p className="animate-rise mt-8 max-w-md text-[0.95rem] leading-relaxed text-silver" style={{ animationDelay: "700ms" }}>
            Premium lash supplies and aftercare essentials, thoughtfully selected for lash artists and lash lovers.
          </p>
          <div className="animate-rise mt-10 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "850ms" }}>
            <Link href="/shop" className="btn btn-primary">Shop collection</Link>
            <Link href="/#artists-edit" className="btn btn-ghost">Explore our products</Link>
          </div>
          <p className="animate-fade mt-14 font-display text-lg italic text-silver/80" style={{ animationDelay: "1300ms" }}>
            Beauty in every detail.
          </p>
        </div>
      </div>
    </section>
  );
}

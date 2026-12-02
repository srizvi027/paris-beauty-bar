import Image from "next/image";
import Link from "next/link";
import Reveal from "../Reveal";
import { siteConfig } from "@/lib/site";

export default function Spotlight() {
  return (
    <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden" aria-labelledby="spot-h">
      <Image src={siteConfig.images.heroFull} alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(35,33,31,0.96)_0%,rgba(31,29,28,0.82)_45%,rgba(33,31,30,0.35)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-ink to-transparent" />
      <div className="container-x py-24">
        <Reveal className="max-w-2xl">
          <p className="label">Product spotlight</p>
          <h2 id="spot-h" className="display mt-5 text-5xl sm:text-7xl">THE DETAILS MAKE <span className="italic metal-text">THE DIFFERENCE.</span></h2>
          <p className="mt-7 max-w-md text-silver">Discover the essentials that help bring every lash look together.</p>
          <Link href="/shop" className="btn btn-primary mt-10">Explore the collection</Link>
        </Reveal>
      </div>
    </section>
  );
}

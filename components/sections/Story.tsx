import Image from "next/image";
import Reveal from "../Reveal";
import { siteConfig } from "@/lib/site";

export default function Story() {
  return (
    <section className="bg-ink py-24 lg:py-36" aria-labelledby="story-h">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="relative lg:col-span-5">
          <div className="grad-border relative aspect-[3/4] overflow-hidden">
            <Image src={siteConfig.images.center} alt="Paris Beauty Bar signature lash tray" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 -right-4 hidden h-40 w-32 overflow-hidden border border-silver/30 sm:block lg:-right-10">
            <Image src={siteConfig.images.detail} alt="" fill sizes="130px" className="object-cover" />
          </div>
        </Reveal>
        <Reveal delay={150} className="lg:col-span-7">
          <p className="label">Our story</p>
          <h2 id="story-h" className="display mt-5 text-4xl sm:text-6xl">YOUR LASH JOURNEY <span className="italic metal-text">STARTS HERE.</span></h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-silver">
            At Paris Beauty Bar, we&rsquo;re all about helping lash artists and lash lovers elevate their artistry with premium lash supplies and aftercare essentials.
          </p>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-silver/70">
            {/* EDIT: add the founder's story and brand philosophy in lib or here */}
            The founder&rsquo;s personal story and brand philosophy will live here — to be written by the owner.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

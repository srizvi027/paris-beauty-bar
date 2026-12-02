import Image from "next/image";
import Reveal from "../Reveal";
import InstagramIcon from "../Instagram";
import { instagramTiles } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export default function InstagramGrid() {
  return (
    <section className="bg-ink py-24 lg:py-32" aria-labelledby="ig-h">
      <div className="container-x">
        <Reveal className="flex flex-col items-center text-center">
          <InstagramIcon size={26} className="text-silver" />
          <h2 id="ig-h" className="display mt-5 text-4xl sm:text-6xl">FOLLOW THE <span className="italic metal-text">BEAUTY.</span></h2>
          <p className="label mt-4">@{siteConfig.instagramHandle}</p>
        </Reveal>
        <div className="mt-14 grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 lg:grid-cols-6">
          {instagramTiles.map((t, i) => (
            <Reveal key={i} delay={i * 70}>
              <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Open Paris Beauty Bar on Instagram" className="group relative block aspect-square overflow-hidden bg-grad-soft">
                {t.src ? (
                  <>
                    <Image src={t.src} alt={t.alt} fill sizes="(min-width:1024px) 16vw, 50vw" className="zoom-img object-cover" />
                    <div className="absolute inset-0 flex items-center justify-center bg-ink/0 transition-colors duration-500 group-hover:bg-ink/55">
                      <InstagramIcon size={26} className="opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    </div>
                  </>
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 border border-dashed border-warm text-silver/50">
                    <InstagramIcon size={20} />
                    <span className="text-[0.55rem] uppercase tracking-[0.22em]">Add photo</span>
                  </div>
                )}
              </a>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><InstagramIcon size={15} /> Follow @ParisBeautyBar</a>
          <p className="mt-5 text-xs text-silver/50">Gallery shows supplied brand photos only — not a live feed.</p>
        </div>
      </div>
    </section>
  );
}

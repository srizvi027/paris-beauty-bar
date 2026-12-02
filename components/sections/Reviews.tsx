import Reveal from "../Reveal";
import { Star } from "lucide-react";
import { reviews } from "@/lib/content";

export default function Reviews() {
  return (
    <section className="bg-rich py-24 lg:py-32" aria-labelledby="rev-h">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="label">Reviews</p>
          <h2 id="rev-h" className="display mt-5 text-4xl sm:text-6xl">LOVED BY <span className="italic metal-text">LASH LOVERS.</span></h2>
        </Reveal>
        <div className="mt-16 grid gap-px bg-warm/40 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={i} delay={i * 100} className="bg-charcoal">
              <figure className="flex h-full flex-col p-9 lg:p-11">
                <span aria-hidden="true" className="font-display text-7xl leading-none text-silver/40">&ldquo;</span>
                {r.rating != null && (
                  <div className="mt-2 flex gap-1" aria-label={`${r.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }, (_, k) => (
                      <Star key={k} size={14} strokeWidth={1.2} className={k < r.rating! ? "fill-silver text-silver" : "text-warm"} />
                    ))}
                  </div>
                )}
                <blockquote className="mt-3 flex-1 font-display text-xl font-light italic leading-relaxed">{r.text}</blockquote>
                <figcaption className="mt-8 border-t border-warm/50 pt-5">
                  <p className="text-[0.7rem] uppercase tracking-[0.22em]">{r.name}</p>
                  {r.product && <p className="mt-1 text-xs text-silver">{r.product}</p>}
                  {r.placeholder && <p className="mt-3 text-[0.58rem] uppercase tracking-[0.22em] text-silver/50">Placeholder — not a real review</p>}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

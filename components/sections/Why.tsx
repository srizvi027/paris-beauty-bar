import Reveal from "../Reveal";
import { Sparkles, Users, Gem, Layers } from "lucide-react";

const points = [
  { icon: Gem, title: "Premium Lash Essentials", text: "Supplies and aftercare chosen with care." },
  { icon: Users, title: "For Lash Artists & Lash Lovers", text: "Made for the table and for everyday." },
  { icon: Sparkles, title: "Thoughtfully Selected Products", text: "A considered edit, never a crowded shelf." },
  { icon: Layers, title: "Beauty Meets Function", text: "Elegant to look at, easy to work with." },
];

export default function Why() {
  return (
    <section className="relative overflow-hidden bg-grad-soft py-24 lg:py-32" aria-labelledby="why-h">
      <div className="hairline absolute inset-x-0 top-0" />
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="label">Why Paris Beauty Bar?</p>
          <h2 id="why-h" className="display mt-5 text-4xl sm:text-6xl">MADE FOR THE LOVE OF <span className="italic metal-text">LASHES.</span></h2>
        </Reveal>
        <div className="mt-16 grid gap-px bg-warm/40 sm:grid-cols-2 lg:grid-cols-4">
          {points.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 90} className="bg-charcoal">
              <div className="flex h-full flex-col p-8 lg:p-10">
                <Icon size={30} strokeWidth={0.9} className="text-silver" />
                <h3 className="mt-8 font-display text-2xl font-normal leading-snug">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-silver">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

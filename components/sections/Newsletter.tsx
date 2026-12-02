import Reveal from "../Reveal";
import NewsletterForm from "../NewsletterForm";

export default function Newsletter() {
  return (
    <section className="relative overflow-hidden bg-grad-metal" aria-labelledby="nl-h">
      <div className="absolute inset-0 bg-ink/85" />
      <div className="container-x relative grid items-end gap-10 py-20 lg:grid-cols-2 lg:py-28">
        <Reveal>
          <p className="label">Exclusive updates</p>
          <h2 id="nl-h" className="display mt-5 text-4xl sm:text-6xl">BE THE FIRST <span className="italic metal-text">TO KNOW.</span></h2>
          <p className="mt-6 max-w-md text-silver">Get updates on new arrivals, beauty essentials, and exclusive offers.</p>
        </Reveal>
        <Reveal delay={150}><NewsletterForm /></Reveal>
      </div>
    </section>
  );
}

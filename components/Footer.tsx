import Link from "next/link";
import Logo from "./Logo";
import InstagramIcon from "./Instagram";
import NewsletterForm from "./NewsletterForm";
import { categories } from "@/lib/products";
import { siteConfig } from "@/lib/site";

const missing = (v: string | null, label: string) => v ?? `${label} — to be added`;

export default function Footer() {
  const c = siteConfig.contact;
  return (
    <footer className="relative mt-0 bg-grad-charcoal">
      <div className="hairline" />
      <div className="container-x grid gap-14 py-16 md:grid-cols-12 lg:py-24">
        <div className="md:col-span-4">
          <Logo height={100} />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-silver">{siteConfig.description}</p>
          <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.24em] text-silver transition-colors hover:text-ivory">
            <InstagramIcon size={18} /> @{siteConfig.instagramHandle}
          </a>
        </div>

        <nav aria-label="Shop" className="md:col-span-2">
          <h3 className="label mb-5">Shop</h3>
          <ul className="space-y-3 text-sm text-silver">
            <li><Link className="transition-colors hover:text-ivory" href="/shop">All products</Link></li>
            {categories.map((cat) => (
              <li key={cat.slug}><Link className="transition-colors hover:text-ivory" href={`/shop?category=${cat.slug}`}>{cat.title}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Support" className="md:col-span-3">
          <h3 className="label mb-5">Customer support</h3>
          <ul className="space-y-3 text-sm text-silver">
            <li><Link className="transition-colors hover:text-ivory" href="/info/contact">Contact</Link></li>
            <li><Link className="transition-colors hover:text-ivory" href="/info/faq">FAQ</Link></li>
            <li><Link className="transition-colors hover:text-ivory" href="/info/shipping-returns">Shipping &amp; Returns</Link></li>
            <li><Link className="transition-colors hover:text-ivory" href="/account">Account</Link></li>
          </ul>
          <ul className="mt-8 space-y-1.5 text-xs text-silver/70">
            <li>{missing(c.email, "Email")}</li>
            <li>{missing(c.phone, "Phone")}</li>
            <li>{missing(c.address, "Address")}</li>
            <li>{missing(c.hours, "Opening hours")}</li>
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h3 className="label mb-5">Be the first to know</h3>
          <p className="mb-5 text-sm text-silver">New arrivals, beauty essentials and exclusive offers.</p>
          <NewsletterForm compact />
        </div>
      </div>

      <div className="border-t border-warm/40">
        <div className="container-x flex flex-col items-start justify-between gap-4 py-6 text-[0.68rem] uppercase tracking-[0.2em] text-silver/70 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Paris Beauty Bar. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-7 gap-y-2">
            <li><Link className="hover:text-ivory" href="/info/privacy-policy">Privacy Policy</Link></li>
            <li><Link className="hover:text-ivory" href="/info/terms">Terms &amp; Conditions</Link></li>
            <li><Link className="hover:text-ivory" href="/info/shipping-returns">Shipping &amp; Returns</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

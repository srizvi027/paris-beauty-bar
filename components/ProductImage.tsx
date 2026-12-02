import Image from "next/image";
import LashArt from "./LashArt";
import type { Product } from "@/lib/products";

/** Product image on a soft metallic backdrop. Falls back to on-brand artwork when no photo is supplied. */
export default function ProductImage({
  product, index = 0, sizes = "(min-width:1024px) 25vw, 50vw", priority = false, className = "",
}: { product: Product; index?: number; sizes?: string; priority?: boolean; className?: string }) {
  const src = product.images[index];
  return (
    <div className={`relative h-full w-full overflow-hidden bg-grad-soft ${className}`}>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(171,169,170,0.18),transparent_65%)]" />
      {src ? (
        <Image
          src={src}
          alt={product.name}
          fill
          sizes={sizes}
          priority={priority}
          className="zoom-img object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8">
          <LashArt className="zoom-img w-3/4 max-w-[240px] opacity-90" />
          <span className="label !text-[0.58rem] text-silver/70">Photo coming soon</span>
        </div>
      )}
    </div>
  );
}

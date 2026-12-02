import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export default function Logo({ height = 100, className = "" }: { height?: number; className?: string }) {
  const { src, width, height: h } = siteConfig.logo;
  return (
    <Link href="/" aria-label="Paris Beauty Bar — home" className={`inline-block ${className}`}>
      <Image src={src} alt="Paris Beauty Bar" width={width} height={h} priority style={{ height, width: "auto" }} />
    </Link>
  );
}

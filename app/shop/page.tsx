import type { Metadata } from "next";
import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import ShopClient from "@/components/ShopClient";

export const metadata: Metadata = {
  title: "Shop",
  description: "Shop premium lash supplies and aftercare essentials from Paris Beauty Bar.",
};

export default function ShopPage() {
  return (
    <>
      <PageHeader label="The collection" title={<>SHOP <span className="italic metal-text">EVERYTHING.</span></>}>
        Premium lash supplies and aftercare essentials, thoughtfully selected.
      </PageHeader>
      <Suspense fallback={<div className="container-x py-24 text-silver">Loading…</div>}>
        <ShopClient />
      </Suspense>
    </>
  );
}

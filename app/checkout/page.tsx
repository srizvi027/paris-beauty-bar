import type { Metadata } from "next";
import CheckoutClient from "@/components/CheckoutClient";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <>
      <PageHeader label="Secure your order" title={<>CHECK<span className="italic metal-text">OUT.</span></>} />
      <CheckoutClient />
    </>
  );
}

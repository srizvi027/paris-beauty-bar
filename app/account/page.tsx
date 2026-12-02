import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "Account", robots: { index: false } };

export default function AccountPage() {
  return (
    <>
      <PageHeader label="Your account" title={<>WELCOME <span className="italic metal-text">BACK.</span></>} />
      <div className="container-x max-w-2xl py-20 text-silver">
        <p>Customer accounts aren&rsquo;t connected yet. When a store platform or auth provider is added, sign-in, order history and saved details will live here.</p>
        <Link href="/shop" className="btn btn-primary mt-10">Continue shopping</Link>
      </div>
    </>
  );
}

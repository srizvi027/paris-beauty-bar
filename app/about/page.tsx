import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Story from "@/components/sections/Story";
import Why from "@/components/sections/Why";
import InstagramGrid from "@/components/sections/InstagramGrid";

export const metadata: Metadata = {
  title: "About",
  description: "Paris Beauty Bar — premium lash supplies and aftercare essentials for lash artists and lash lovers.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader label="About" title={<>BEAUTY IN <span className="italic metal-text">EVERY DETAIL.</span></>} />
      <Story />
      <Why />
      <InstagramGrid />
    </>
  );
}

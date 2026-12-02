import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { infoPages } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(infoPages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: infoPages[slug]?.title ?? "Info" };
}

export default async function InfoPage({ params }: Props) {
  const { slug } = await params;
  const page = infoPages[slug];
  if (!page) notFound();
  return (
    <>
      <PageHeader label="Paris Beauty Bar" title={page.title} />
      <div className="container-x max-w-2xl space-y-5 py-20 leading-relaxed text-silver">
        {page.body.map((t, i) => <p key={i}>{t}</p>)}
      </div>
    </>
  );
}

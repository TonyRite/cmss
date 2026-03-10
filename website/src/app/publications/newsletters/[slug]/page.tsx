import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SAMPLE_NEWSLETTERS } from "@/lib/content";
import ContentDetail from "@/components/content/ContentDetail";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SAMPLE_NEWSLETTERS.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const newsletter = SAMPLE_NEWSLETTERS.find((n) => n.slug === slug);
  if (!newsletter) return { title: "Not Found" };
  return { title: newsletter.title, description: newsletter.description };
}

export default async function NewsletterDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const newsletter = SAMPLE_NEWSLETTERS.find((n) => n.slug === slug);
  if (!newsletter) notFound();

  return <ContentDetail item={newsletter} backHref="/publications/newsletters" backLabel="Newsletters" />;
}

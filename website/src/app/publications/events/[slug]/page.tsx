import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SAMPLE_EVENTS } from "@/lib/content";
import ContentDetail from "@/components/content/ContentDetail";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SAMPLE_EVENTS.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = SAMPLE_EVENTS.find((e) => e.slug === slug);
  if (!event) return { title: "Not Found" };
  return { title: event.title, description: event.description };
}

export default async function EventDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const event = SAMPLE_EVENTS.find((e) => e.slug === slug);
  if (!event) notFound();

  return <ContentDetail item={event} backHref="/publications/events" backLabel="Events" />;
}

import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SAMPLE_TRAININGS } from "@/lib/content";
import ContentDetail from "@/components/content/ContentDetail";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SAMPLE_TRAININGS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const training = SAMPLE_TRAININGS.find((t) => t.slug === slug);
  if (!training) return { title: "Not Found" };
  return { title: training.title, description: training.description };
}

export default async function TrainingDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const training = SAMPLE_TRAININGS.find((t) => t.slug === slug);
  if (!training) notFound();

  return <ContentDetail item={training} backHref="/projects/training" backLabel="Training" />;
}

import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SAMPLE_PROJECTS } from "@/lib/content";
import ContentDetail from "@/components/content/ContentDetail";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SAMPLE_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = SAMPLE_PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Not Found" };
  return { title: project.title, description: project.description };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = SAMPLE_PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return <ContentDetail item={project} backHref="/projects" backLabel="Projects" />;
}

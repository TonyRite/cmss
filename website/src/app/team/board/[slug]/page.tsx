import { Metadata } from "next";
import { notFound } from "next/navigation";
import { TEAM_MEMBERS } from "@/lib/constants";
import MemberDetail from "@/components/team/MemberDetail";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return TEAM_MEMBERS.board.map((member) => ({
    slug: member.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const member = TEAM_MEMBERS.board.find((m) => m.slug === slug);
  if (!member) return { title: "Not Found" };

  return {
    title: member.name,
    description: `${member.name} - ${member.role} at CMSS Tanzania`,
  };
}

export default async function BoardMemberDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const member = TEAM_MEMBERS.board.find((m) => m.slug === slug);
  if (!member) notFound();

  return <MemberDetail member={member} backHref="/team/board" backLabel="Board Members" />;
}

"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import PersonCard from "@/components/team/PersonCard";

interface TeamMember {
  name: string;
  role: string;
  image: string;
  slug: string;
}

interface TeamGridProps {
  members: readonly TeamMember[] | TeamMember[];
  basePath: string;
}

export default function TeamGrid({ members, basePath }: TeamGridProps) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {members.map((member, i) => (
        <AnimatedSection key={member.slug} delay={i * 0.1}>
          <PersonCard
            name={member.name}
            role={member.role}
            image={member.image}
            slug={member.slug}
            basePath={basePath}
          />
        </AnimatedSection>
      ))}
    </div>
  );
}

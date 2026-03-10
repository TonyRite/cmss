import { Metadata } from "next";
import TeamHero from "@/components/team/TeamHero";
import ContentGrid from "@/components/content/ContentGrid";
import InquiryCTA from "@/components/layout/InquiryCTA";
import WaveDecoration from "@/components/ui/WaveDecoration";
import { SAMPLE_PROJECTS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore CMSS projects advancing maritime safety and ocean conservation in Tanzania.",
};

export default function ProjectsPage() {
  return (
    <>
      <TeamHero
        label="Projects"
        title="Track our journey."
        description="Our work feels different because it's grounded in trust — we collaborate closely with coastal communities, government bodies, and partners to create solutions that protect and empower."
      />
      <WaveDecoration color="#ffffff" className="-mt-1" />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ContentGrid items={SAMPLE_PROJECTS} basePath="/projects" />
        </div>
      </section>
      <InquiryCTA />
    </>
  );
}

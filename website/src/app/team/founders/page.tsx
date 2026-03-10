import { Metadata } from "next";
import TeamHero from "@/components/team/TeamHero";
import TeamGrid from "@/components/team/TeamGrid";
import InquiryCTA from "@/components/layout/InquiryCTA";
import WaveDecoration from "@/components/ui/WaveDecoration";
import { TEAM_MEMBERS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Founders",
  description: "Meet the founders of CMSS - seasoned professionals driving maritime safety in Tanzania.",
};

export default function FoundersPage() {
  return (
    <>
      <TeamHero
        label="Founders"
        title="Guided by experience. Driven by impact."
        description="Led by seasoned professionals, CMSS delivers impactful guidance for safer waters."
      />
      <WaveDecoration color="#ffffff" className="-mt-1" />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <TeamGrid members={TEAM_MEMBERS.founders} basePath="/team/founders" />
        </div>
      </section>
      <InquiryCTA />
    </>
  );
}

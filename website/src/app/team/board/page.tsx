import { Metadata } from "next";
import TeamHero from "@/components/team/TeamHero";
import TeamGrid from "@/components/team/TeamGrid";
import InquiryCTA from "@/components/layout/InquiryCTA";
import WaveDecoration from "@/components/ui/WaveDecoration";
import { TEAM_MEMBERS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Board Members",
  description: "Meet the board members guiding CMSS Tanzania's strategic direction.",
};

export default function BoardPage() {
  return (
    <>
      <TeamHero
        label="Board Members"
        title="Strategic leadership. Shared purpose."
        description="Our board members bring diverse expertise to guide CMSS's mission for safer maritime futures."
      />
      <WaveDecoration color="#ffffff" className="-mt-1" />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <TeamGrid members={TEAM_MEMBERS.board} basePath="/team/board" />
        </div>
      </section>
      <InquiryCTA />
    </>
  );
}

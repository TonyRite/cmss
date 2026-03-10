import { Metadata } from "next";
import TeamHero from "@/components/team/TeamHero";
import ContentGrid from "@/components/content/ContentGrid";
import InquiryCTA from "@/components/layout/InquiryCTA";
import WaveDecoration from "@/components/ui/WaveDecoration";
import { SAMPLE_TRAININGS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Training",
  description: "CMSS training programs for maritime professionals in Tanzania and East Africa.",
};

export default function TrainingPage() {
  return (
    <>
      <TeamHero
        label="Training"
        title="Building capacity. Empowering change."
        description="Our training programs equip maritime professionals with the knowledge and skills needed to address today's challenges."
      />
      <WaveDecoration color="#ffffff" className="-mt-1" />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ContentGrid items={SAMPLE_TRAININGS} basePath="/projects/training" />
        </div>
      </section>
      <InquiryCTA />
    </>
  );
}

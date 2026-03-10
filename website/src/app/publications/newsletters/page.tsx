import { Metadata } from "next";
import TeamHero from "@/components/team/TeamHero";
import ContentGrid from "@/components/content/ContentGrid";
import InquiryCTA from "@/components/layout/InquiryCTA";
import WaveDecoration from "@/components/ui/WaveDecoration";
import { SAMPLE_NEWSLETTERS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Newsletters",
  description: "Stay updated with CMSS newsletters covering maritime safety developments in Tanzania.",
};

export default function NewslettersPage() {
  return (
    <>
      <TeamHero
        label="Newsletters"
        title="Stay informed."
        description="Our newsletters keep you updated on the latest developments in maritime safety, security, and environmental stewardship."
      />
      <WaveDecoration color="#ffffff" className="-mt-1" />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ContentGrid items={SAMPLE_NEWSLETTERS} basePath="/publications/newsletters" />
        </div>
      </section>
      <InquiryCTA />
    </>
  );
}

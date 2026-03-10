import { Metadata } from "next";
import TeamHero from "@/components/team/TeamHero";
import ContentGrid from "@/components/content/ContentGrid";
import InquiryCTA from "@/components/layout/InquiryCTA";
import WaveDecoration from "@/components/ui/WaveDecoration";
import { SAMPLE_EVENTS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Events",
  description: "CMSS events, conferences, and webinars on maritime safety and security.",
};

export default function EventsPage() {
  return (
    <>
      <TeamHero
        label="Events"
        title="Events and Webinars."
        description="Join us at our upcoming events and webinars focused on maritime safety, security, and environmental stewardship."
      />
      <WaveDecoration color="#ffffff" className="-mt-1" />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ContentGrid items={SAMPLE_EVENTS} basePath="/publications/events" />
        </div>
      </section>
      <InquiryCTA />
    </>
  );
}

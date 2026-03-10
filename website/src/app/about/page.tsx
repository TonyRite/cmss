import { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import WhoWeAre from "@/components/about/WhoWeAre";
import CoreValues from "@/components/about/CoreValues";
import InquiryCTA from "@/components/layout/InquiryCTA";
import WaveDecoration from "@/components/ui/WaveDecoration";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about CMSS - Centre for Maritime Safety and Security in Tanzania. Our story, mission, vision, and core values.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <WaveDecoration color="#ffffff" className="-mt-1" />
      <WhoWeAre />
      <WaveDecoration color="#faf8f5" className="-mt-1" />
      <CoreValues />
      <InquiryCTA />
    </>
  );
}

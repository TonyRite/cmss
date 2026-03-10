import HeroSlider from "@/components/home/HeroSlider";
import MissionVision from "@/components/home/MissionVision";
import PartnersMarquee from "@/components/home/PartnersMarquee";
import InquiryCTA from "@/components/layout/InquiryCTA";
import WaveDecoration from "@/components/ui/WaveDecoration";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <WaveDecoration color="#faf8f5" className="-mt-1" />
      <MissionVision />
      <WaveDecoration color="#ffffff" className="-mt-1" />
      <PartnersMarquee />
      <InquiryCTA />
    </>
  );
}

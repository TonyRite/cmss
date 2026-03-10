import { Metadata } from "next";
import TeamHero from "@/components/team/TeamHero";
import WaveDecoration from "@/components/ui/WaveDecoration";
import AnimatedSection from "@/components/ui/AnimatedSection";
import DonationForm from "@/components/forms/DonationForm";
import { Heart, Waves, GraduationCap, TreePine } from "lucide-react";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support CMSS Youth Volunteers Program. Your donation helps protect Tanzania's marine and inland waters.",
};

const impactAreas = [
  {
    icon: Waves,
    title: "Ocean Conservation",
    description: "Fund beach cleanups, coral reef monitoring, and marine ecosystem protection.",
    amount: "50,000 TZS",
  },
  {
    icon: GraduationCap,
    title: "Youth Training",
    description: "Sponsor a young volunteer's training in maritime safety and conservation.",
    amount: "100,000 TZS",
  },
  {
    icon: TreePine,
    title: "Community Programs",
    description: "Support coastal community education and sustainable fishing practices.",
    amount: "250,000 TZS",
  },
  {
    icon: Heart,
    title: "Full Sponsorship",
    description: "Fully sponsor a volunteer's 3-month program including training and equipment.",
    amount: "500,000 TZS",
  },
];

export default function DonatePage() {
  return (
    <>
      <TeamHero
        label="Support Us"
        title="Invest in the future of our oceans."
        description="Every contribution helps us empower youth volunteers, protect marine ecosystems, and build a safer maritime future for Tanzania."
      />
      <WaveDecoration color="#ffffff" className="-mt-1" />

      {/* Impact Areas */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block text-sm font-semibold tracking-widest uppercase text-ocean-400 mb-4">
              Your Impact
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-ocean-900 tracking-tight mb-4">
              Where your donation goes
            </h2>
            <p className="text-ocean-600 max-w-2xl mx-auto">
              100% of donations go directly to supporting CMSS Youth Volunteers Program activities.
            </p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {impactAreas.map((area, i) => (
              <AnimatedSection key={area.title} delay={i * 0.1}>
                <div className="group p-6 rounded-3xl bg-gradient-to-br from-ocean-50 to-white border border-ocean-100/50 hover:border-ocean-200 hover:shadow-xl hover:shadow-ocean-50 transition-all duration-300 h-full flex flex-col">
                  <div className="w-14 h-14 rounded-2xl bg-ocean-400/10 group-hover:bg-ocean-400 flex items-center justify-center mb-5 transition-all duration-300">
                    <area.icon className="w-7 h-7 text-ocean-400 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-lg font-bold text-ocean-900 mb-2">{area.title}</h3>
                  <p className="text-sm text-ocean-600 leading-relaxed flex-1 mb-4">{area.description}</p>
                  <p className="text-sm font-bold text-ocean-400">From {area.amount}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Donation Form */}
          <div className="max-w-2xl mx-auto">
            <AnimatedSection>
              <div className="text-center mb-12">
                <span className="inline-block text-sm font-semibold tracking-widest uppercase text-ocean-400 mb-4">
                  Make a Donation
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-ocean-900 tracking-tight">
                  Every drop counts.
                </h2>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <DonationForm />
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}

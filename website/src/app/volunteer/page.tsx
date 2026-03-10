import { Metadata } from "next";
import TeamHero from "@/components/team/TeamHero";
import WaveDecoration from "@/components/ui/WaveDecoration";
import AnimatedSection from "@/components/ui/AnimatedSection";
import VolunteerForm from "@/components/forms/VolunteerForm";
import { Users, Globe, Award, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "Volunteer",
  description:
    "Join the CMSS Youth Volunteers Program. Make a difference in maritime safety and ocean conservation in Tanzania.",
};

const benefits = [
  {
    icon: Globe,
    title: "Real-World Impact",
    description: "Work on projects that directly protect Tanzania's marine ecosystems and coastal communities.",
  },
  {
    icon: Users,
    title: "Network & Community",
    description: "Connect with like-minded youth, maritime professionals, and international organizations.",
  },
  {
    icon: Award,
    title: "Skills & Certification",
    description: "Gain hands-on experience, professional training, and a certificate of completion.",
  },
  {
    icon: Heart,
    title: "Personal Growth",
    description: "Develop leadership, teamwork, and communication skills in a dynamic environment.",
  },
];

export default function VolunteerPage() {
  return (
    <>
      <TeamHero
        label="Youth Volunteers"
        title="Join the movement. Protect our oceans."
        description="The CMSS Youth Volunteers Program empowers young Tanzanians to become champions of maritime safety and ocean conservation."
      />
      <WaveDecoration color="#ffffff" className="-mt-1" />

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block text-sm font-semibold tracking-widest uppercase text-ocean-400 mb-4">
              Why Volunteer
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-ocean-900 tracking-tight">
              What you&apos;ll gain
            </h2>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {benefits.map((benefit, i) => (
              <AnimatedSection key={benefit.title} delay={i * 0.1}>
                <div className="text-center p-6 rounded-3xl bg-ocean-50/50 border border-ocean-100/50 h-full">
                  <div className="w-14 h-14 rounded-2xl bg-ocean-400/10 flex items-center justify-center mx-auto mb-5">
                    <benefit.icon className="w-7 h-7 text-ocean-400" />
                  </div>
                  <h3 className="text-lg font-bold text-ocean-900 mb-2">{benefit.title}</h3>
                  <p className="text-sm text-ocean-600 leading-relaxed">{benefit.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Registration Form */}
          <div className="max-w-3xl mx-auto">
            <AnimatedSection>
              <div className="text-center mb-12">
                <span className="inline-block text-sm font-semibold tracking-widest uppercase text-ocean-400 mb-4">
                  Registration
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-ocean-900 tracking-tight mb-4">
                  Apply to Volunteer
                </h2>
                <p className="text-ocean-600">
                  Fill out the form below and our team will review your application.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <VolunteerForm />
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}

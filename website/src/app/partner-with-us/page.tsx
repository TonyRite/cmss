import { Metadata } from "next";
import ContactForm from "@/components/forms/ContactForm";
import TeamHero from "@/components/team/TeamHero";
import WaveDecoration from "@/components/ui/WaveDecoration";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { SITE_CONFIG } from "@/lib/constants";
import { Mail, Phone, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Partner With Us",
  description: "Ready to collaborate? Contact CMSS Tanzania to explore partnership opportunities.",
};

export default function PartnerWithUsPage() {
  return (
    <>
      <TeamHero
        label="Contact Us"
        title="Ready to collaborate? Tell us what you need."
        description="Whether you're looking to partner, volunteer, or learn more about our work — we'd love to hear from you."
      />
      <WaveDecoration color="#ffffff" className="-mt-1" />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Form */}
            <AnimatedSection className="lg:col-span-3" direction="left">
              <ContactForm />
            </AnimatedSection>

            {/* Contact Info */}
            <AnimatedSection className="lg:col-span-2" direction="right" delay={0.2}>
              <div className="sticky top-32">
                <h3 className="text-2xl font-bold text-ocean-900 mb-2">
                  You Have any Question?
                </h3>
                <p className="text-ocean-600 mb-8">
                  Feel Free to Contact With us.
                </p>

                <div className="space-y-6">
                  <a
                    href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`}
                    className="flex items-start gap-4 p-5 rounded-2xl border border-ocean-100 hover:border-ocean-200 hover:shadow-lg hover:shadow-ocean-50 transition-all group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-ocean-50 group-hover:bg-ocean-400 flex items-center justify-center transition-colors shrink-0">
                      <Phone className="w-5 h-5 text-ocean-400 group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="text-sm text-ocean-500 mb-1">Call us today</p>
                      <p className="text-lg font-semibold text-ocean-900">
                        {SITE_CONFIG.phone}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-start gap-4 p-5 rounded-2xl border border-ocean-100 hover:border-ocean-200 hover:shadow-lg hover:shadow-ocean-50 transition-all group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-ocean-50 group-hover:bg-ocean-400 flex items-center justify-center transition-colors shrink-0">
                      <Mail className="w-5 h-5 text-ocean-400 group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="text-sm text-ocean-500 mb-1">
                        Send us email for any kind of inquiry
                      </p>
                      <p className="text-lg font-semibold text-ocean-900">
                        {SITE_CONFIG.email}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4 p-5 rounded-2xl border border-ocean-100">
                    <div className="w-12 h-12 rounded-xl bg-ocean-50 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-ocean-400" />
                    </div>
                    <div>
                      <p className="text-sm text-ocean-500 mb-1">Visit us at</p>
                      <p className="text-ocean-900 font-medium leading-relaxed">
                        {SITE_CONFIG.address.building}
                        <br />
                        {SITE_CONFIG.address.plot}
                        <br />
                        {SITE_CONFIG.address.street}
                        <br />
                        {SITE_CONFIG.address.poBox}
                        <br />
                        {SITE_CONFIG.address.city}, {SITE_CONFIG.address.country}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}

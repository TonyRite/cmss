import { Metadata } from "next";
import TeamHero from "@/components/team/TeamHero";
import WaveDecoration from "@/components/ui/WaveDecoration";
import AnimatedSection from "@/components/ui/AnimatedSection";
import PaymentForm from "@/components/forms/PaymentForm";
import { Shield, Clock, CreditCard } from "lucide-react";

export const metadata: Metadata = {
  title: "Make a Payment",
  description: "Make a secure payment to CMSS Tanzania through NBC bank integration.",
};

const features = [
  {
    icon: Shield,
    title: "Secure & Encrypted",
    description: "All transactions are secured with bank-grade encryption.",
  },
  {
    icon: CreditCard,
    title: "NBC Bank Direct",
    description: "Payments go directly to CMSS's official NBC bank account.",
  },
  {
    icon: Clock,
    title: "Instant Processing",
    description: "Receive instant confirmation upon successful payment.",
  },
];

export default function PaymentPage() {
  return (
    <>
      <TeamHero
        label="Payments"
        title="Make a payment."
        description="Secure online payment directly linked to the CMSS bank account at NBC (National Bank of Commerce)."
      />
      <WaveDecoration color="#ffffff" className="-mt-1" />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Trust indicators */}
          <div className="grid sm:grid-cols-3 gap-6 mb-16">
            {features.map((feature, i) => (
              <AnimatedSection key={feature.title} delay={i * 0.1}>
                <div className="flex items-start gap-4 p-6 rounded-2xl bg-ocean-50/50 border border-ocean-100/50">
                  <div className="w-12 h-12 rounded-xl bg-ocean-400/10 flex items-center justify-center shrink-0">
                    <feature.icon className="w-6 h-6 text-ocean-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-ocean-900 mb-1">{feature.title}</h3>
                    <p className="text-sm text-ocean-600">{feature.description}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <div className="grid lg:grid-cols-5 gap-12">
            <AnimatedSection className="lg:col-span-3">
              <PaymentForm />
            </AnimatedSection>

            <AnimatedSection className="lg:col-span-2" delay={0.2}>
              <div className="sticky top-32 p-8 rounded-3xl bg-ocean-900 text-white">
                <h3 className="text-xl font-bold mb-6">Bank Details</h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <p className="text-ocean-400 mb-1">Bank Name</p>
                    <p className="font-medium">National Bank of Commerce (NBC)</p>
                  </div>
                  <div>
                    <p className="text-ocean-400 mb-1">Account Name</p>
                    <p className="font-medium">Centre for Maritime Safety and Security</p>
                  </div>
                  <div>
                    <p className="text-ocean-400 mb-1">Account Number</p>
                    <p className="font-medium font-mono">XXXX-XXXX-XXXX</p>
                    <p className="text-ocean-500 text-xs mt-1">Contact us for full details</p>
                  </div>
                  <div>
                    <p className="text-ocean-400 mb-1">Branch</p>
                    <p className="font-medium">Dar es Salaam Main Branch</p>
                  </div>
                  <div>
                    <p className="text-ocean-400 mb-1">SWIFT Code</p>
                    <p className="font-medium font-mono">NLCBTZTX</p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <p className="text-xs text-white/40 leading-relaxed">
                    For bank transfers, please include your name and payment purpose
                    as the reference. Contact us at info@cmss.or.tz for any payment-related
                    inquiries.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}

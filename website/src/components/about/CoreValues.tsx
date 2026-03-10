"use client";

import { motion } from "framer-motion";
import { Shield, Users, Scale, Anchor, Lightbulb, Heart } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { CORE_VALUES } from "@/lib/constants";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Shield,
  Users,
  Scale,
  Anchor,
  Lightbulb,
  Heart,
};

export default function CoreValues() {
  return (
    <section className="py-32 bg-sand-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection className="text-center mb-20">
          <span className="inline-block text-sm font-semibold tracking-widest uppercase text-ocean-400 mb-4">
            What Guides Us
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-ocean-900 tracking-tight">
            Core Values
          </h2>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CORE_VALUES.map((value, i) => {
            const Icon = iconMap[value.icon];
            return (
              <AnimatedSection key={value.title} delay={i * 0.08}>
                <motion.div
                  whileHover={{
                    y: -8,
                    rotateX: 2,
                    rotateY: -2,
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="card-3d group relative p-8 rounded-3xl bg-white border border-ocean-100/50 hover:border-ocean-200 hover:shadow-xl hover:shadow-ocean-100/50 transition-all duration-500 h-full"
                >
                  <div className="w-14 h-14 rounded-2xl bg-ocean-50 group-hover:bg-ocean-400 flex items-center justify-center mb-6 transition-all duration-300">
                    {Icon && (
                      <Icon className="w-7 h-7 text-ocean-400 group-hover:text-white transition-colors duration-300" />
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-ocean-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-ocean-600 leading-relaxed">
                    {value.description}
                  </p>

                  {/* Decorative corner accent */}
                  <div className="absolute top-0 right-0 w-24 h-24 rounded-bl-[60px] bg-ocean-50/50 group-hover:bg-ocean-100/50 transition-colors duration-500 -z-0 rounded-tr-3xl" />
                </motion.div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}

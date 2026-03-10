"use client";

import { motion } from "framer-motion";
import { Eye, Target } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Button from "@/components/ui/Button";
import { ArrowUpRight } from "lucide-react";

const cards = [
  {
    icon: Eye,
    label: "Vision",
    text: "A resilient, inclusive, and well-governed maritime future for Tanzania.",
    gradient: "from-ocean-400/20 to-ocean-500/10",
  },
  {
    icon: Target,
    label: "Mission",
    text: "To advance maritime safety, security, and environmental stewardship across Tanzania's marine and inland waters, fostering collaboration, building institutional capacity, and promoting evidence-based practices that safeguard ocean resources and strengthen resilience.",
    gradient: "from-ocean-500/20 to-ocean-600/10",
  },
];

export default function MissionVision() {
  return (
    <section className="relative py-32 bg-ocean-100 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-ocean-200/60 blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-ocean-300/40 blur-3xl translate-y-1/2 -translate-x-1/3 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection className="text-center mb-20">
          <span className="inline-block text-sm font-semibold tracking-widest uppercase text-ocean-400 mb-4">
            Our Purpose
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-ocean-900 tracking-tight mb-6">
            Charting the course for
            <br />
            <span className="gradient-text">safer waters.</span>
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {cards.map((card, i) => (
            <AnimatedSection key={card.label} delay={i * 0.15}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`relative group p-10 rounded-3xl bg-gradient-to-br ${card.gradient} border border-ocean-100/50 backdrop-blur-sm h-full`}
              >
                {/* Glass overlay on hover */}
                <div className="absolute inset-0 rounded-3xl bg-white/0 group-hover:bg-white/40 transition-all duration-500" />

                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-ocean-400/10 flex items-center justify-center mb-6 group-hover:bg-ocean-400 group-hover:scale-110 transition-all duration-300">
                    <card.icon className="w-7 h-7 text-ocean-400 group-hover:text-white transition-colors duration-300" />
                  </div>

                  <h3 className="text-sm font-semibold tracking-widest uppercase text-ocean-500 mb-4">
                    {card.label}
                  </h3>

                  <p className="text-ocean-800 text-lg leading-relaxed">
                    {card.text}
                  </p>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.3} className="text-center mt-16">
          <Button href="/projects" variant="primary" size="lg">
            View Projects
            <ArrowUpRight className="w-5 h-5" />
          </Button>
        </AnimatedSection>
      </div>
    </section>
  );
}

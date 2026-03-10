"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Button from "@/components/ui/Button";
import { ArrowUpRight, Eye, Target } from "lucide-react";

export default function WhoWeAre() {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <AnimatedSection direction="left">
            <span className="inline-block text-sm font-semibold tracking-widest uppercase text-ocean-400 mb-4">
              Who We Are
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-ocean-900 tracking-tight mb-8 leading-tight">
              Guardians of
              <br />
              Tanzania&apos;s waters.
            </h2>
            <div className="space-y-6 text-ocean-700 text-lg leading-relaxed">
              <p>
                The <strong className="text-ocean-900">Centre for Maritime Safety and Security in Tanzania (CMSS)</strong> is
                a registered non-governmental organization working to promote
                safety, security, and sustainability across Tanzania&apos;s marine and
                inland waters.
              </p>
              <p>
                We collaborate with communities, institutions, and government
                bodies to protect ocean resources and secure a resilient maritime
                future.
              </p>
            </div>

            <div className="mt-10">
              <Button href="/projects">
                View Our Projects
                <ArrowUpRight className="w-5 h-5" />
              </Button>
            </div>
          </AnimatedSection>

          {/* Vision & Mission Cards */}
          <div className="space-y-6">
            <AnimatedSection direction="right" delay={0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                className="p-8 rounded-3xl bg-gradient-to-br from-ocean-50 to-ocean-100/50 border border-ocean-100"
              >
                <div className="w-12 h-12 rounded-2xl bg-ocean-400/10 flex items-center justify-center mb-5">
                  <Eye className="w-6 h-6 text-ocean-400" />
                </div>
                <h3 className="text-sm font-semibold tracking-widest uppercase text-ocean-500 mb-3">
                  Vision
                </h3>
                <p className="text-ocean-800 text-lg leading-relaxed">
                  A resilient, inclusive, and well-governed maritime future for Tanzania.
                </p>
              </motion.div>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={0.2}>
              <motion.div
                whileHover={{ y: -4 }}
                className="p-8 rounded-3xl bg-gradient-to-br from-ocean-900 to-ocean-800 border border-ocean-700"
              >
                <div className="w-12 h-12 rounded-2xl bg-ocean-400/20 flex items-center justify-center mb-5">
                  <Target className="w-6 h-6 text-ocean-400" />
                </div>
                <h3 className="text-sm font-semibold tracking-widest uppercase text-ocean-400 mb-3">
                  Mission
                </h3>
                <p className="text-white/80 text-lg leading-relaxed">
                  To advance maritime safety, security, and environmental stewardship
                  across Tanzania&apos;s marine and inland waters, fostering collaboration,
                  building institutional capacity, and promoting evidence-based practices
                  that safeguard ocean resources and strengthen resilience.
                </p>
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}

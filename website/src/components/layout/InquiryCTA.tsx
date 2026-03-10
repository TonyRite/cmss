"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { ArrowUpRight } from "lucide-react";

export default function InquiryCTA() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Ocean gradient background */}
      <div className="absolute inset-0 ocean-gradient" />

      {/* Animated wave pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1440 600" preserveAspectRatio="none">
          <path
            d="M0,300 Q360,200 720,300 T1440,300 L1440,600 L0,600 Z"
            fill="white"
            opacity="0.1"
          >
            <animate
              attributeName="d"
              dur="10s"
              repeatCount="indefinite"
              values="M0,300 Q360,200 720,300 T1440,300 L1440,600 L0,600 Z;M0,300 Q360,400 720,300 T1440,300 L1440,600 L0,600 Z;M0,300 Q360,200 720,300 T1440,300 L1440,600 L0,600 Z"
            />
          </path>
        </svg>
      </div>

      {/* Floating bubbles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="bubble"
            style={{
              left: `${15 + i * 15}%`,
              width: `${8 + i * 4}px`,
              height: `${8 + i * 4}px`,
              animationDuration: `${8 + i * 2}s`,
              animationDelay: `${i * 1.5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Any inquiries?
          </h2>
          <p className="text-lg md:text-xl text-white/60 mb-10 max-w-2xl mx-auto">
            Steering through uncertainty? Let CMSS be your compass — contact us
            now.
          </p>
          <Button href="/partner-with-us" variant="outline" size="lg">
            Contact Us Now
            <ArrowUpRight className="w-5 h-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

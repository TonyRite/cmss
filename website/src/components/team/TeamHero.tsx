"use client";

import { motion } from "framer-motion";

interface TeamHeroProps {
  label: string;
  title: string;
  description: string;
}

export default function TeamHero({ label, title, description }: TeamHeroProps) {
  return (
    <section className="relative pt-32 pb-24 overflow-hidden ocean-gradient min-h-[50vh] flex items-center">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-ocean-400/10 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px w-12 bg-ocean-400" />
            <span className="text-ocean-400 text-sm font-medium tracking-widest uppercase">
              {label}
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.05] mb-8">
            {title}
          </h1>

          <p className="text-lg md:text-xl text-white/60 leading-relaxed max-w-2xl">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

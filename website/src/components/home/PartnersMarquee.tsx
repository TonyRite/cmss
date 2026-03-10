"use client";

import { PARTNERS } from "@/lib/constants";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function PartnersMarquee() {
  // Double the partners for seamless loop
  const doubledPartners = [...PARTNERS, ...PARTNERS];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block text-sm font-semibold tracking-widest uppercase text-ocean-400 mb-4">
            Trusted By
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-ocean-900 tracking-tight">
            Our Partners
          </h2>
        </AnimatedSection>
      </div>

      {/* Marquee container */}
      <div
        className="relative group"
        aria-label="Partner organizations"
      >
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee group-hover:[animation-play-state:paused]">
          {doubledPartners.map((partner, i) => (
            <a
              key={`${partner.name}-${i}`}
              href={partner.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 mx-8 flex items-center justify-center h-20 px-6 group/partner"
            >
              {/* Partner name as styled text (until actual logos are provided) */}
              <span className="text-lg font-semibold text-ocean-300 grayscale opacity-50 group-hover/partner:grayscale-0 group-hover/partner:opacity-100 group-hover/partner:text-ocean-500 transition-all duration-500 whitespace-nowrap">
                {partner.name}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

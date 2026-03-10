"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import ContentCard from "@/components/content/ContentCard";
import type { ContentItem } from "@/lib/content";

interface ContentGridProps {
  items: ContentItem[];
  basePath: string;
}

export default function ContentGrid({ items, basePath }: ContentGridProps) {
  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="w-20 h-20 rounded-full bg-ocean-50 flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-ocean-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <p className="text-xl text-ocean-500 font-medium">No posts found yet.</p>
        <p className="text-ocean-400 mt-2">Check back soon for updates.</p>
      </div>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {items.map((item, i) => (
        <AnimatedSection key={item.slug} delay={i * 0.08}>
          <ContentCard item={item} basePath={basePath} />
        </AnimatedSection>
      ))}
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";
import { formatDate } from "@/lib/utils";
import WaveDecoration from "@/components/ui/WaveDecoration";
import InquiryCTA from "@/components/layout/InquiryCTA";
import type { ContentItem } from "@/lib/content";

interface ContentDetailProps {
  item: ContentItem;
  backHref: string;
  backLabel: string;
}

export default function ContentDetail({ item, backHref, backLabel }: ContentDetailProps) {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-24 ocean-gradient overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${item.image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ocean-900/80 to-ocean-900" />
        </div>

        <div className="relative max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              href={backHref}
              className="inline-flex items-center gap-2 text-ocean-400 hover:text-ocean-300 transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Back to {backLabel}</span>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="flex items-center gap-4 mb-6">
              {item.category && (
                <span className="px-3 py-1 text-xs font-semibold bg-ocean-400/20 text-ocean-300 rounded-full">
                  {item.category}
                </span>
              )}
              {item.status && (
                <span
                  className={`px-3 py-1 text-xs font-semibold rounded-full ${
                    item.status === "active"
                      ? "bg-emerald-500/20 text-emerald-400"
                      : item.status === "upcoming"
                        ? "bg-ocean-400/20 text-ocean-300"
                        : "bg-white/10 text-white/60"
                  }`}
                >
                  {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                </span>
              )}
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
              {item.title}
            </h1>

            <div className="flex items-center gap-2 text-ocean-400">
              <Calendar className="w-4 h-4" />
              <time className="text-sm font-medium">{formatDate(item.date)}</time>
            </div>
          </motion.div>
        </div>
      </section>

      <WaveDecoration color="#ffffff" className="-mt-1" />

      {/* Content */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="prose prose-lg prose-ocean max-w-none text-ocean-700 leading-relaxed"
          >
            <p className="text-xl leading-relaxed">{item.description}</p>
            {/* In production, the full MDX content would render here */}
            <div className="mt-12 p-8 rounded-2xl bg-ocean-50 border border-ocean-100">
              <p className="text-ocean-500 text-center italic">
                Full content will be available soon. This is a placeholder for the detailed content
                that will be managed through the content management system.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <InquiryCTA />
    </>
  );
}

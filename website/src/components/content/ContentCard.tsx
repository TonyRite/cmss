"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Calendar } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { ContentItem } from "@/lib/content";

interface ContentCardProps {
  item: ContentItem;
  basePath: string;
}

export default function ContentCard({ item, basePath }: ContentCardProps) {
  return (
    <Link href={`${basePath}/${item.slug}`}>
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="group relative overflow-hidden rounded-3xl bg-white border border-ocean-100/50 hover:border-ocean-200 hover:shadow-2xl hover:shadow-ocean-100/50 transition-all duration-500 h-full flex flex-col"
      >
        {/* Image */}
        <div className="relative h-56 overflow-hidden bg-gradient-to-br from-ocean-100 to-ocean-200">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: `url(${item.image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ocean-900/40 to-transparent" />

          {/* Category badge */}
          {item.category && (
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 text-xs font-semibold bg-white/90 backdrop-blur-sm text-ocean-700 rounded-full">
                {item.category}
              </span>
            </div>
          )}

          {/* Status badge */}
          {item.status && (
            <div className="absolute top-4 right-4">
              <span
                className={`px-3 py-1 text-xs font-semibold rounded-full backdrop-blur-sm ${
                  item.status === "active"
                    ? "bg-emerald-500/90 text-white"
                    : item.status === "upcoming"
                      ? "bg-ocean-400/90 text-white"
                      : "bg-white/90 text-ocean-600"
                }`}
              >
                {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
              </span>
            </div>
          )}

          {/* Arrow */}
          <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
            <ArrowUpRight className="w-5 h-5 text-white" />
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-center gap-2 text-sm text-ocean-500 mb-3">
            <Calendar className="w-4 h-4" />
            <time>{formatDate(item.date)}</time>
          </div>
          <h3 className="text-xl font-bold text-ocean-900 mb-3 group-hover:text-ocean-500 transition-colors">
            {item.title}
          </h3>
          <p className="text-ocean-600 leading-relaxed flex-1">
            {item.description}
          </p>
        </div>
      </motion.article>
    </Link>
  );
}

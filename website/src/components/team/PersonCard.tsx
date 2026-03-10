"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface PersonCardProps {
  name: string;
  role: string;
  image: string;
  slug: string;
  basePath: string;
}

export default function PersonCard({ name, role, image, slug, basePath }: PersonCardProps) {
  return (
    <Link href={`${basePath}/${slug}`}>
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="group relative overflow-hidden rounded-3xl bg-white border border-ocean-100/50 hover:border-ocean-200 hover:shadow-2xl hover:shadow-ocean-100/50 transition-all duration-500"
      >
        {/* Photo */}
        <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-ocean-100 to-ocean-200">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: `url(${image})` }}
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-ocean-900/90 via-ocean-900/20 to-transparent" />

          {/* Placeholder icon when no photo */}
          <div className="absolute inset-0 flex items-center justify-center">
            <svg
              className="w-24 h-24 text-ocean-300/50"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          </div>

          {/* Info at bottom */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <h3 className="text-xl font-bold text-white mb-1">{name}</h3>
            <p className="text-ocean-300 text-sm font-medium">{role}</p>
          </div>

          {/* Arrow indicator */}
          <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110">
            <ArrowUpRight className="w-5 h-5 text-white" />
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Linkedin } from "lucide-react";
import WaveDecoration from "@/components/ui/WaveDecoration";
import InquiryCTA from "@/components/layout/InquiryCTA";

interface Member {
  name: string;
  role: string;
  image: string;
  slug: string;
  bio: string;
  linkedin: string;
}

interface MemberDetailProps {
  member: Member;
  backHref: string;
  backLabel: string;
}

export default function MemberDetail({ member, backHref, backLabel }: MemberDetailProps) {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-24 ocean-gradient min-h-[50vh] flex items-end">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-ocean-400/10 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full">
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

          <div className="grid lg:grid-cols-3 gap-12 items-end">
            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-1"
            >
              <div className="relative aspect-[3/4] max-w-sm rounded-3xl overflow-hidden bg-gradient-to-br from-ocean-700 to-ocean-800 shadow-2xl">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${member.image})` }}
                />
                {/* Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-32 h-32 text-ocean-500/30" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
              </div>
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-4">
                {member.name}
              </h1>
              <p className="text-xl text-ocean-400 font-medium mb-6">
                {member.role}
              </p>
              {member.linkedin && member.linkedin !== "#" && (
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white/60 hover:text-ocean-400 transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                  <span className="text-sm">LinkedIn Profile</span>
                </a>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      <WaveDecoration color="#ffffff" className="-mt-1" />

      {/* Bio */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h2 className="text-2xl font-bold text-ocean-900 mb-8">Biography</h2>
            <div className="prose prose-lg prose-ocean max-w-none text-ocean-700 leading-relaxed">
              <p>{member.bio}</p>
            </div>
          </motion.div>
        </div>
      </section>

      <InquiryCTA />
    </>
  );
}

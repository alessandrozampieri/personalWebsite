"use client";

import { motion } from "framer-motion";
import { Download, Star, Zap, MessageCircle } from "lucide-react";
import Image from "next/image";

const PILLARS = [
  {
    icon: Star,
    title: "Excellence",
    description:
      "I take pride in doing things well. Every project deserves careful attention to detail and craftsmanship.",
  },
  {
    icon: Zap,
    title: "Speed",
    description:
      "I like to work hard and fast. I deliver on time without sacrificing quality.",
  },
  {
    icon: MessageCircle,
    title: "Responsiveness",
    description:
      "You can rely on me to be responsive. Clear communication is the foundation of every collaboration.",
  },
] as const;

const STATS = [
  { value: "10+", label: "Years of experience" },
  { value: "150+", label: "Projects completed" },
] as const;

const BADGE_SIZE = 120;
const BADGE_RADIUS = 46;
const C = BADGE_SIZE / 2;
const circlePathD = `M ${C},${C} m -${BADGE_RADIUS},0 a ${BADGE_RADIUS},${BADGE_RADIUS} 0 1,1 0,0.001 z`;

export default function CVSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: -8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-start"
    >
      {/* ── Left column: photo + badge + stats ── */}
      <div className="relative rounded-3xl overflow-hidden shadow-[0_20px_40px_-12px_rgba(0,0,0,0.25)]">
        <Image
          src="/developer-ai-1.png"
          alt="Alessandro Zampieri"
          width={640}
          height={800}
          className="w-full h-full object-cover"
        />

        {/* Rotating CV badge */}
        <div className="absolute top-5 right-5 z-20">
          <a
            href="/cv.pdf"
            download
            aria-label="Download my CV"
            className="relative w-[120px] h-[120px] rounded-full bg-white border border-zinc-200 shadow-md cursor-pointer hover:shadow-lg transition-shadow block"
          >
            {/* Layer 1: rotating text arc */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, ease: "linear", repeat: Infinity }}
              className="absolute inset-0 flex items-center justify-center"
              aria-hidden="true"
            >
              <svg
                width={BADGE_SIZE}
                height={BADGE_SIZE}
                viewBox={`0 0 ${BADGE_SIZE} ${BADGE_SIZE}`}
              >
                <defs>
                  <path id="cvBadgePath" d={circlePathD} />
                </defs>
                <text fontSize="8" fontWeight="600" fill="currentColor" className="fill-zinc-700">
                  <textPath href="#cvBadgePath" startOffset="0%">
                    DOWNLOAD · YOUR CV · DOWNLOAD · YOUR CV ·&nbsp;
                  </textPath>
                </text>
              </svg>
            </motion.div>

            {/* Layer 2: static center icon */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <Download size={20} strokeWidth={1.5} className="text-zinc-950" />
            </div>
          </a>
        </div>

        {/* Stats bar */}
        <div className="absolute bottom-0 left-0 right-0 z-20 flex">
          {STATS.map(({ value, label }) => (
            <div
              key={label}
              className="flex-1 bg-zinc-950/90 backdrop-blur-sm px-4 py-4 first:rounded-bl-3xl last:rounded-br-3xl"
            >
              <p className="text-xl font-bold text-white leading-none">{value}</p>
              <p className="text-xs text-zinc-400 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Right column: value pillars ── */}
      <div className="flex flex-col justify-center space-y-6">
        {PILLARS.map(({ icon: Icon, title, description }) => (
          <div key={title} className="flex gap-4 items-start">
            <div className="flex-shrink-0 w-9 h-9 rounded-full bg-zinc-100 flex items-center justify-center">
              <Icon size={16} strokeWidth={1.5} className="text-zinc-600" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-zinc-900">{title}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed">{description}</p>
            </div>
          </div>
        ))}

        {/* Curved tagline */}
        <div className="mt-2">
          <svg
            viewBox="0 0 220 44"
            className="w-full max-w-[220px] overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <path id="curvePath" d="M 0,36 Q 110,0 220,36" />
            </defs>
            <text fontSize="12" fontStyle="italic" fill="currentColor" className="fill-zinc-400">
              <textPath href="#curvePath">
                What differentiates me from others
              </textPath>
            </text>
          </svg>
        </div>
      </div>
    </motion.section>
  );
}

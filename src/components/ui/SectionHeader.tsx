"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-3xl"
    >
      <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[#FFC857]">
        <span className="rounded-md border border-[#FFD43B]/35 bg-[#FFD43B]/10 px-2 py-0.5 text-[#FFD43B]">
          {index}
        </span>
        <span className="h-px w-8 bg-gradient-to-r from-[#FFD43B]/70 to-[#F5B82E]/50" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FFF8E7]">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#A9A69B]">
          {description}
        </p>
      )}
    </motion.div>
  );
}

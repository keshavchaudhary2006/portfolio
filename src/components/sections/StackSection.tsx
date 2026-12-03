"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  SKILL_CATEGORIES,
  TECH_STACK,
  type SkillCategory,
  type StackItem,
} from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TechIcon } from "@/components/ui/TechIcon";
import { useAdaptiveMotion } from "@/hooks/useAdaptiveMotion";

const SkillsScene = dynamic(
  () => import("@/components/canvas/SkillsScene").then((m) => m.SkillsScene),
  { ssr: false }
);

const FILTER_OPTIONS: Array<"All" | SkillCategory> = ["All", ...SKILL_CATEGORIES];

const CATEGORY_HEX: Record<"All" | SkillCategory, string> = {
  All: "#FFD43B",
  Programming: "#FFC857",
  "AI & Machine Learning": "#FFD43B",
  Backend: "#F5B82E",
  "Database & Infrastructure": "#FFC857",
  Frontend: "#FFD43B",
};

const ICON_ACCENT: Record<StackItem["accent"], string> = {
  purple: "border-[#FFD43B]/35 bg-[#FFD43B]/15 text-[#FFD43B] group-hover:border-[#FFD43B]/70 group-hover:shadow-[0_0_20px_rgba(255,212,59,0.3)]",
  blue: "border-[#F5B82E]/35 bg-[#F5B82E]/15 text-[#F5B82E] group-hover:border-[#F5B82E]/70 group-hover:shadow-[0_0_20px_rgba(245,184,46,0.3)]",
  cyan: "border-[#FFC857]/35 bg-[#FFC857]/15 text-[#FFC857] group-hover:border-[#FFC857]/70 group-hover:shadow-[0_0_20px_rgba(255,200,87,0.3)]",
};

const GLOW_RGBA: Record<StackItem["accent"], string> = {
  purple: "rgba(255, 212, 59, 0.2)",
  blue: "rgba(245, 184, 46, 0.2)",
  cyan: "rgba(255, 200, 87, 0.2)",
};

function FloatingSkillCard({
  item,
  index,
}: {
  item: StackItem;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { isMobile, isFinePointer, prefersReducedMotion } = useAdaptiveMotion();
  const canTilt = !isMobile && isFinePointer && !prefersReducedMotion;

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const rotateX = useSpring(rotateXRaw, { stiffness: 260, damping: 20 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 260, damping: 20 });

  const spotlight = useMotionTemplate`radial-gradient(220px circle at ${glowX}% ${glowY}%, ${GLOW_RGBA[item.accent]}, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rotateXRaw.set((0.5 - py) * 16);
    rotateYRaw.set((px - 0.5) * 16);
    glowX.set(px * 100);
    glowY.set(py * 100);
  };

  const handleMouseLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  return (
    <motion.div
      layout
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.4,
        delay: Math.min((index % 8) * 0.04, 0.28),
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: canTilt ? 900 : undefined }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
        style={
          canTilt
            ? {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        animate={
          canTilt
            ? {
                y: [0, index % 2 === 0 ? -4 : -3, 0],
              }
            : undefined
        }
        transition={{
          y: {
            duration: 3.6 + (index % 4) * 0.45,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
        className="group relative glass-panel glow-border rounded-2xl p-5 overflow-hidden transition-colors duration-300 hover:border-[#FFD43B]/35"
      >
        {/* Dynamic cursor hover glow */}
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        <div
          className="relative z-10 flex items-center gap-4"
          style={{ transform: "translateZ(18px)" }}
        >
          <span
            className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${ICON_ACCENT[item.accent]}`}
          >
            <TechIcon id={item.id} className="h-5 w-5" />
          </span>

          <div className="min-w-0">
            <h3 className="font-[family-name:var(--font-space-grotesk)] text-base font-bold text-[#FFF8E7] truncate">
              {item.name}
            </h3>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-[#A9A69B] truncate">
              {item.category}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function StackSection() {
  const [activeCategory, setActiveCategory] = useState<"All" | SkillCategory>(
    "All"
  );

  const filtered =
    activeCategory === "All"
      ? TECH_STACK
      : TECH_STACK.filter((item) => item.category === activeCategory);

  return (
    <section
      id="stack"
      className="relative py-24 sm:py-32 cyber-grid border-t border-[#343329] overflow-hidden"
    >
      {/* Subtle 3D Spatial Backdrop */}
      <SkillsScene accentColor={CATEGORY_HEX[activeCategory]} />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          index="06"
          eyebrow="Technical Skills"
          title="Technologies across the stack."
          description="Filter by domain to explore the languages, AI/ML frameworks, backend tools, databases, infrastructure, and frontend technologies I work with."
        />

        {/* Category Filter Bar */}
        <div className="mt-10 flex flex-wrap items-center gap-2.5">
          {FILTER_OPTIONS.map((category) => {
            const isActive = category === activeCategory;
            const count =
              category === "All"
                ? TECH_STACK.length
                : TECH_STACK.filter((s) => s.category === category).length;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-[#FFD43B] via-[#FFC857] to-[#F5B82E] text-[#0D0D0B] shadow-[0_0_24px_rgba(255,212,59,0.28)]"
                    : "border border-[#343329] bg-[#171713] text-[#F7F4EA] hover:border-[#FFD43B]/45 hover:text-[#FFF8E7]"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    isActive
                      ? "bg-[#0D0D0B]/15 text-[#0D0D0B]"
                      : "bg-[#0D0D0B]/70 text-[#A9A69B]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Floating Interactive 3D Skill Cards */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => (
              <FloatingSkillCard key={item.id} item={item} index={idx} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

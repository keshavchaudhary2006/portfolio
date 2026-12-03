"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion";
import {
  Briefcase,
  CheckCircle2,
  Expand,
  MapPin,
  ShieldCheck,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import {
  PROFESSIONAL_EXPERIENCE,
  type ExperienceEntry,
} from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { useAdaptiveMotion } from "@/hooks/useAdaptiveMotion";

gsap.registerPlugin(ScrollTrigger);

const RESP_ACCENTS = {
  purple: {
    badge: "border-[#FFD43B]/35 bg-[#FFD43B]/15 text-[#FFD43B]",
    glow: "rgba(255, 212, 59, 0.2)",
  },
  cyan: {
    badge: "border-[#FFC857]/35 bg-[#FFC857]/15 text-[#FFC857]",
    glow: "rgba(255, 200, 87, 0.2)",
  },
  blue: {
    badge: "border-[#F5B82E]/35 bg-[#F5B82E]/15 text-[#F5B82E]",
    glow: "rgba(245, 184, 46, 0.2)",
  },
} as const;

const RESP_ICONS = {
  "edge-cases": Terminal,
  autoqc: ShieldCheck,
  "prompts-rubrics": Sparkles,
} as const;

function ExperienceDetailModal({
  entry,
  onClose,
}: {
  entry: ExperienceEntry | null;
  onClose: () => void;
}) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!entry) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [entry, onClose]);

  return (
    <AnimatePresence>
      {entry && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="experience-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[85] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl glass-panel border border-[#343329] shadow-[0_25px_90px_rgba(0,0,0,0.88)]"
          >
            <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-[#343329] bg-[#0D0D0B]/95 backdrop-blur-xl px-6 py-5">
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#FFD43B]/35 bg-[#171713] p-2">
                  <Image
                    src={entry.logoPath}
                    alt={`${entry.company} logo`}
                    width={40}
                    height={40}
                    className="h-8 w-8 object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-[#FFD43B]/35 bg-[#FFD43B]/12 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#FFF8E7]">
                      {entry.designation}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#A9A69B]">
                      <MapPin className="h-3 w-3 text-[#FFD43B]" />
                      <span>{entry.location}</span>
                    </span>
                  </div>
                  <h3
                    id="experience-modal-title"
                    className="mt-1 font-[family-name:var(--font-space-grotesk)] text-xl sm:text-2xl font-bold text-[#FFF8E7]"
                  >
                    {entry.company}
                  </h3>
                </div>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close experience details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#343329] bg-[#171713] text-[#A9A69B] hover:border-[#FFD43B]/50 hover:text-[#FFF8E7] transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {/* Role & Engagement Summary */}
              <div className="rounded-xl border border-[#343329] bg-[#171713]/75 p-5 space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#FFD43B]">
                  Roles &amp; Engagement
                </p>
                <p className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#FFF8E7]">
                  {entry.primaryRole}
                </p>
                <p className="font-mono text-xs text-[#FFC857]">
                  {entry.secondaryRole}
                </p>
              </div>

              {/* All Three Responsibilities */}
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-widest text-[#FFD43B]">
                  Responsibilities &amp; Achievements
                </p>
                <div className="space-y-3.5">
                  {entry.responsibilities.map((resp) => {
                    const styles = RESP_ACCENTS[resp.accent];
                    const Icon =
                      RESP_ICONS[resp.id as keyof typeof RESP_ICONS] ??
                      CheckCircle2;
                    return (
                      <div
                        key={resp.id}
                        className="rounded-xl border border-[#343329] bg-[#171713]/65 p-5 flex items-start gap-4"
                      >
                        <span
                          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${styles.badge}`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] text-[#A9A69B]">
                              {"//"}{resp.index}
                            </span>
                            <h4 className="font-[family-name:var(--font-space-grotesk)] text-base font-bold text-[#FFF8E7]">
                              {resp.title}
                            </h4>
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-[#F7F4EA]/90">
                            {resp.summary}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [selectedEntry, setSelectedEntry] = useState<ExperienceEntry | null>(
    null
  );

  const { isMobile, isFinePointer, prefersReducedMotion } = useAdaptiveMotion();
  const canGlow = !isMobile && isFinePointer && !prefersReducedMotion;

  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${glowX}% ${glowY}%, rgba(255, 212, 59, 0.16), rgba(245, 184, 46, 0.08) 45%, transparent 75%)`;

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".exp-reveal", {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canGlow || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    glowX.set(((e.clientX - rect.left) / rect.width) * 100);
    glowY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 sm:py-32 cyber-grid border-t border-[#343329] overflow-hidden"
    >
      {/* Subtle golden & amber ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 -left-24 h-80 w-80 rounded-full bg-[#FFD43B]/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 -right-24 h-80 w-80 rounded-full bg-[#F5B82E]/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          index="EXP"
          eyebrow="Professional Experience"
          title="Contract engineering & frontier AI evaluation."
          description="Hands-on independent contract work diagnosing production-style AI edge cases, building deterministic validation pipelines, and stress-testing frontier LLMs."
        />

        {/* Professional Experience Timeline */}
        <div className="mt-12 relative pl-6 sm:pl-10 space-y-8">
          {/* Glowing vertical timeline rail */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3.5 top-4 bottom-4 w-[2px] rounded-full bg-gradient-to-b from-[#FFD43B] via-[#FFC857] to-[#F5B82E] opacity-80"
          />

          {PROFESSIONAL_EXPERIENCE.map((entry) => (
            <div key={entry.id} className="exp-reveal relative">
              {/* Pulsing Timeline Node */}
              <span
                aria-hidden="true"
                className="absolute -left-[22px] sm:-left-[34px] top-8 flex h-4 w-4 items-center justify-center rounded-full border border-[#FFD43B] bg-[#0D0D0B] shadow-[0_0_14px_rgba(255,212,59,0.65)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFD43B]" />
              </span>

              {/* Clickable Mercor Experience Card */}
              <motion.article
                ref={cardRef}
                onMouseMove={handleCardMove}
                onClick={() => setSelectedEntry(entry)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedEntry(entry);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Open expanded details for ${entry.company}`}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.995 }}
                className="group relative cursor-pointer glass-panel glow-border rounded-3xl p-6 sm:p-8 overflow-hidden transition-shadow duration-300 hover:shadow-[0_22px_70px_rgba(0,0,0,0.78)]"
              >
                {/* Mouse-following glow */}
                {canGlow && (
                  <motion.div
                    aria-hidden="true"
                    style={{ background: spotlight }}
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                )}

                <div className="relative z-10 space-y-7">
                  {/* Top Header Row: Authentic Logo + Company + Badges + Animated Stat */}
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pb-6 border-b border-[#343329]">
                    <div className="flex items-start sm:items-center gap-4">
                      <div className="flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-2xl border border-[#FFD43B]/35 bg-[#171713] p-2.5 shadow-[0_0_24px_rgba(255,212,59,0.16)]">
                        <Image
                          src={entry.logoPath}
                          alt={`${entry.company} official logo`}
                          width={48}
                          height={48}
                          className="h-10 w-10 object-contain"
                        />
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFD43B]/35 bg-[#FFD43B]/12 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#FFF8E7]">
                            <Briefcase className="h-3 w-3 text-[#FFD43B]" />
                            <span>{entry.designation}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#343329] bg-[#171713] px-3 py-0.5 font-mono text-[11px] text-[#F7F4EA]">
                            <MapPin className="h-3 w-3 text-[#FFD43B]" />
                            <span>{entry.location}</span>
                          </span>
                        </div>

                        <h3 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold tracking-tight text-[#FFF8E7]">
                          {entry.company}
                        </h3>
                        <p className="mt-1 text-sm sm:text-base font-medium text-[#F7F4EA]">
                          {entry.primaryRole}
                        </p>
                        <p className="mt-0.5 font-mono text-xs text-[#FFC857]">
                          {entry.secondaryRole}
                        </p>
                      </div>
                    </div>

                    {/* Animated Highlight Stat + Expand Prompt */}
                    <div className="flex sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-4">
                      <div className="rounded-2xl border border-[#FFD43B]/35 bg-gradient-to-br from-[#FFD43B]/15 via-[#FFC857]/10 to-[#F5B82E]/15 px-5 py-3.5 text-left lg:text-right">
                        <p className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#FFF8E7] via-[#FFD43B] to-[#F5B82E]">
                          <AnimatedCounter
                            target={entry.highlightStat.target}
                            suffix={entry.highlightStat.suffix}
                          />
                        </p>
                        <p className="font-mono text-[10px] uppercase tracking-widest text-[#F7F4EA]">
                          {entry.highlightStat.label}
                        </p>
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#FFD43B]/35 bg-[#FFD43B]/10 px-3.5 py-2 font-mono text-xs text-[#FFF8E7] transition-colors group-hover:border-[#FFD43B]/65 group-hover:bg-[#FFD43B]/20">
                        <Expand className="h-3.5 w-3.5 text-[#FFD43B]" />
                        <span>Click for Full Details</span>
                      </span>
                    </div>
                  </div>

                  {/* Interactive Responsibility Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {entry.responsibilities.map((resp, idx) => {
                      const styles = RESP_ACCENTS[resp.accent];
                      const Icon =
                        RESP_ICONS[resp.id as keyof typeof RESP_ICONS] ??
                        CheckCircle2;
                      return (
                        <motion.div
                          key={resp.id}
                          initial={
                            prefersReducedMotion ? false : { opacity: 0, y: 16 }
                          }
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.45, delay: idx * 0.08 }}
                          whileHover={
                            prefersReducedMotion ? undefined : { y: -3 }
                          }
                          className="rounded-2xl border border-[#343329] bg-[#0D0D0B]/70 p-5 flex flex-col justify-between transition-colors hover:border-[#FFD43B]/45"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-3.5">
                              <span
                                className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border ${styles.badge}`}
                              >
                                <Icon className="h-4 w-4" />
                              </span>
                              <span className="font-mono text-[11px] text-[#A9A69B]">
                                {"//"}{resp.index}
                              </span>
                            </div>

                            <h4 className="font-[family-name:var(--font-space-grotesk)] text-base font-bold text-[#FFF8E7]">
                              {resp.title}
                            </h4>
                            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#F7F4EA]/90">
                              {resp.summary}
                            </p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </motion.article>
            </div>
          ))}
        </div>
      </div>

      <ExperienceDetailModal
        entry={selectedEntry}
        onClose={() => setSelectedEntry(null)}
      />
    </section>
  );
}

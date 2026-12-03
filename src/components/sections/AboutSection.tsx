"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Compass, Sparkles, Terminal } from "lucide-react";
import { ABOUT_DATA } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { DownloadResumeButton } from "@/components/ui/DownloadResumeButton";

gsap.registerPlugin(ScrollTrigger);

const AboutScene = dynamic(
  () => import("@/components/canvas/AboutScene").then((m) => m.AboutScene),
  { ssr: false }
);

const STAT_ACCENTS = {
  purple: "from-[#FFD43B]/20 to-[#FFD43B]/5 border-[#FFD43B]/35 text-[#FFD43B]",
  cyan: "from-[#FFC857]/20 to-[#FFC857]/5 border-[#FFC857]/35 text-[#FFC857]",
  blue: "from-[#F5B82E]/20 to-[#F5B82E]/5 border-[#F5B82E]/35 text-[#FFF8E7]",
} as const;

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeJourneyIdx, setActiveJourneyIdx] = useState(0);
  const activeNode = ABOUT_DATA.journey[activeJourneyIdx];

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".about-reveal", {
          y: 28,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-32 border-t border-[#343329] overflow-hidden"
    >
      {/* Ambient Depth Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -left-32 h-96 w-96 rounded-full bg-[#FFD43B]/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -right-32 h-96 w-96 rounded-full bg-[#F5B82E]/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          index="00"
          eyebrow="About Me"
          title={ABOUT_DATA.headline}
        />

        {/* Top Split: Narrative + Floating 3D Object */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            {ABOUT_DATA.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={`about-reveal text-base sm:text-lg leading-relaxed ${
                  idx === 0 ? "text-[#FFF8E7] font-medium text-lg sm:text-xl" : "text-[#F7F4EA]/90"
                }`}
              >
                {paragraph}
              </p>
            ))}

            {/* Recognition Badges */}
            <div className="about-reveal pt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ABOUT_DATA.recognitions.map((rec) => (
                <div
                  key={rec.title}
                  className="glass-panel glow-border rounded-xl p-4 flex items-start gap-3.5"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#FFD43B]/35 bg-[#FFD43B]/12 text-[#FFD43B]">
                    <Award className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#FFF8E7]">
                        {rec.title}
                      </span>
                      <span className="rounded-md border border-[#FFC857]/35 bg-[#FFC857]/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#FFC857]">
                        {rec.badge}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#A9A69B]">{rec.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="about-reveal pt-2">
              <DownloadResumeButton variant="compact" />
            </div>
          </div>

          {/* Floating 3D Visual Card */}
          <div className="about-reveal lg:col-span-5 glass-panel rounded-2xl overflow-hidden flex flex-col min-h-[300px] sm:min-h-[340px]">
            <div className="flex items-center justify-between border-b border-[#343329] px-5 py-3">
              <div className="flex items-center gap-2 font-mono text-xs text-[#F7F4EA]">
                <Sparkles className="h-3.5 w-3.5 text-[#FFD43B]" />
                <span>Interactive Geometry</span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#A9A69B]">
                Cursor Reactive
              </span>
            </div>
            <div className="flex-1 min-h-[250px]">
              <AboutScene />
            </div>
          </div>
        </div>

        {/* Elegant Statistics Grid */}
        <div className="about-reveal mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {ABOUT_DATA.stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-panel glow-border rounded-2xl p-5 sm:p-6 transition-transform duration-300 hover:-translate-y-1"
            >
              <div
                className={`inline-flex rounded-lg border bg-gradient-to-br px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest ${STAT_ACCENTS[stat.accent]}`}
              >
                {stat.label}
              </div>
              <p className="mt-4 font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold tracking-tight text-[#FFF8E7]">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-[#A9A69B]">{stat.sublabel}</p>
            </div>
          ))}
        </div>

        {/* Interactive Visual Journey */}
        <div className="about-reveal mt-12 glass-panel rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-6 border-b border-[#343329]">
            <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-[#FFD43B]">
              <Compass className="h-4 w-4" />
              <span>Interactive Journey</span>
            </div>
            <span className="font-mono text-[11px] text-[#A9A69B]">
              Select a milestone to inspect focus areas
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Animated Vertical Timeline Rail */}
            <div className="lg:col-span-5 relative pl-6 space-y-3">
              {/* Background Track */}
              <div
                aria-hidden="true"
                className="absolute left-2.5 top-4 bottom-4 w-px bg-[#343329]"
              />
              {/* Animated Progress Rail */}
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={{
                  height: `${((activeJourneyIdx + 1) / ABOUT_DATA.journey.length) * 100}%`,
                }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-2.5 top-4 max-h-[calc(100%-2rem)] w-[2px] -translate-x-[0.5px] rounded-full bg-gradient-to-b from-[#FFD43B] via-[#FFC857] to-[#F5B82E]"
              />

              {ABOUT_DATA.journey.map((node, index) => {
                const isActive = index === activeJourneyIdx;
                const isReached = index <= activeJourneyIdx;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveJourneyIdx(index)}
                    className={`relative w-full text-left rounded-xl p-4 transition-all border ${
                      isActive
                        ? "border-[#FFD43B]/55 bg-[#FFD43B]/10 shadow-[0_0_24px_rgba(255,212,59,0.12)]"
                        : "border-[#343329] bg-[#171713]/60 hover:border-[#FFD43B]/35 hover:bg-[#171713]"
                    }`}
                  >
                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[21px] top-1/2 -translate-y-1/2 h-3 w-3 rounded-full border transition-all ${
                        isActive
                          ? "border-[#FFD43B] bg-[#FFD43B] shadow-[0_0_12px_#FFD43B] scale-110"
                          : isReached
                          ? "border-[#F5B82E] bg-[#F5B82E]/85"
                          : "border-[#343329] bg-[#0D0D0B]"
                      }`}
                    />
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#FFC857]">
                        0{index + 1} · {node.tag}
                      </span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-[#FFD43B] shadow-[0_0_8px_#FFD43B]" />
                      )}
                    </div>
                    <p className="mt-1 font-[family-name:var(--font-space-grotesk)] text-sm sm:text-base font-semibold text-[#FFF8E7]">
                      {node.title}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Milestone Detail */}
            <div className="lg:col-span-7 rounded-xl border border-[#343329] bg-[#0D0D0B]/70 p-6 sm:p-7 min-h-[230px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeNode.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="inline-flex items-center gap-2 font-mono text-xs text-[#FFD43B]">
                    <Terminal className="h-3.5 w-3.5" />
                    <span>{activeNode.subtitle}</span>
                  </div>
                  <h3 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#FFF8E7]">
                    {activeNode.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#F7F4EA]/90">
                    {activeNode.summary}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {activeNode.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#343329] bg-[#171713] px-2.5 py-1 font-mono text-[11px] text-[#F7F4EA]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

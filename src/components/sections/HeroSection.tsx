"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ArrowDown, GraduationCap, Mail, Sparkles } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { DownloadResumeButton } from "@/components/ui/DownloadResumeButton";

const HeroScene = dynamic(
  () => import("@/components/canvas/HeroScene").then((m) => m.HeroScene),
  { ssr: false }
);

const HEADLINE_WORDS = [
  { text: "Building", highlight: false },
  { text: "Intelligent", highlight: true },
  { text: "Systems.", highlight: true },
  { text: "Engineering", highlight: false },
  { text: "the", highlight: false },
  { text: "Future.", highlight: true },
];

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".hero-word", {
          y: 36,
          opacity: 0,
          duration: 0.85,
          stagger: 0.075,
          ease: "power3.out",
          clearProps: "transform",
        });

        gsap.from(".hero-stagger", {
          y: 22,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          delay: 0.2,
          ease: "power3.out",
          clearProps: "transform",
        });
      }, containerRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden flex items-center pt-24 pb-16"
    >
      {/* Interactive 3D WebGL Stage */}
      <HeroScene />

      {/* Atmospheric radial vignettes for readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_24%_48%,rgba(13,13,11,0.92)_0%,rgba(13,13,11,0.56)_48%,rgba(13,13,11,0.2)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 z-[1] bg-gradient-to-t from-[#0D0D0B] to-transparent"
      />

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-8 pointer-events-none">
        <div className="max-w-2xl pointer-events-auto">
          {/* Name & Subtitle Pill */}
          <div className="hero-stagger mb-5 inline-flex flex-wrap items-center gap-2.5 rounded-full glass-pill px-4 py-1.5 text-xs font-mono text-[#F7F4EA]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFD43B] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FFD43B]" />
            </span>
            <span className="font-semibold text-[#FFF8E7]">{PORTFOLIO_PROFILE.name}</span>
            <span className="text-[#A9A69B]">·</span>
            <span className="text-[#FFC857]">{PORTFOLIO_PROFILE.role}</span>
          </div>

          {/* Animated Text Reveal Heading */}
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] text-[#FFF8E7]">
            {HEADLINE_WORDS.map((word, idx) => (
              <span
                key={`${word.text}-${idx}`}
                className="inline-block overflow-hidden align-bottom mr-[0.26em]"
              >
                <span
                  className={`hero-word inline-block ${
                    word.highlight ? "text-gradient-electric" : "text-[#FFF8E7]"
                  }`}
                >
                  {word.text}
                </span>
              </span>
            ))}
          </h1>

          {/* Introduction */}
          <p className="hero-stagger mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#F7F4EA]/90">
            {PORTFOLIO_PROFILE.heroIntro}
          </p>

          {/* Education Credential */}
          <div className="hero-stagger mt-6 inline-flex flex-wrap items-center gap-3 rounded-xl glass-panel px-4 py-2.5 text-xs sm:text-sm">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#FFD43B]/35 bg-[#FFD43B]/12 text-[#FFD43B]">
              <GraduationCap className="h-4 w-4" />
            </span>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
              <span className="font-semibold text-[#FFF8E7]">
                {PORTFOLIO_PROFILE.education.institution}
              </span>
              <span className="text-[#A9A69B]">·</span>
              <span className="text-[#F7F4EA]/90">
                {PORTFOLIO_PROFILE.education.degree}
              </span>
              <span className="rounded-md border border-[#FFD43B]/35 bg-[#FFD43B]/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#FFD43B]">
                CGPA: {PORTFOLIO_PROFILE.education.cgpa}
              </span>
            </div>
          </div>

          {/* 3 Primary CTA Buttons */}
          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticButton href="#projects" variant="primary">
              <Sparkles className="h-4 w-4" />
              <span>Explore My Work</span>
            </MagneticButton>

            <DownloadResumeButton variant="hero" />

            <MagneticButton href="#contact" variant="secondary">
              <Mail className="h-4 w-4 text-[#FFD43B]" />
              <span>Contact Me</span>
            </MagneticButton>
          </div>

          {/* 3D Interaction Hint */}
          <div className="hero-stagger mt-9 flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-[#A9A69B]">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#FFD43B]" />
            <span>Interactive 3D Stage · Move cursor for parallax · Click sphere to pulse</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#craft"
        aria-label="Scroll to Engineering Craft"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[#A9A69B] transition-colors hover:text-[#FFD43B]"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.25em]">Scroll</span>
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}

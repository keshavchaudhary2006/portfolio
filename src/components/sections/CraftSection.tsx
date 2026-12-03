"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Box, Cpu, Layers, Sparkles } from "lucide-react";
import { CRAFT_PILLARS } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

const PILLAR_ICONS = {
  architecture: Layers,
  webgl: Box,
  motion: Sparkles,
  performance: Cpu,
} as const;

const ACCENT_MAP = {
  purple: "text-[#FFD43B] border-[#FFD43B]/35 bg-[#FFD43B]/12",
  blue: "text-[#F5B82E] border-[#F5B82E]/35 bg-[#F5B82E]/12",
  cyan: "text-[#FFC857] border-[#FFC857]/35 bg-[#FFC857]/12",
} as const;

export function CraftSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".craft-card", {
          y: 30,
          opacity: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".craft-grid",
            start: "top 82%",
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
      id="craft"
      ref={sectionRef}
      className="relative py-24 sm:py-32 cyber-grid border-t border-[#343329]"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          index="04"
          eyebrow="Engineering Craft"
          title="Where systems architecture meets spatial craft."
          description="Every interface is engineered from first principles—combining strict component architecture, real-time 3D rendering, and purposeful motion."
        />

        <div className="craft-grid mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          {CRAFT_PILLARS.map((pillar) => {
            const Icon =
              PILLAR_ICONS[pillar.id as keyof typeof PILLAR_ICONS] ?? Layers;
            const accentStyle = ACCENT_MAP[pillar.accent];

            return (
              <article
                key={pillar.id}
                className="craft-card glass-panel glow-border rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${accentStyle}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs tracking-widest text-[#A9A69B]">
                      {"//"}{pillar.index}
                    </span>
                  </div>

                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl sm:text-2xl font-bold text-[#FFF8E7]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[#FFC857]">
                    {pillar.subtitle}
                  </p>
                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#A9A69B]">
                    {pillar.description}
                  </p>
                </div>

                <ul className="mt-6 pt-5 border-t border-[#343329] space-y-2">
                  {pillar.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-[#F7F4EA]/90"
                    >
                      <span className="h-1 w-1 rounded-full bg-[#FFD43B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

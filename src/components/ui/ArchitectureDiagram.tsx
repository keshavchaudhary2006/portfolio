"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play, RotateCcw } from "lucide-react";
import type { ArchitectureStage } from "@/types/projects";

interface ArchitectureDiagramProps {
  stages: ArchitectureStage[];
  accentHex: string;
}

export function ArchitectureDiagram({
  stages,
  accentHex,
}: ArchitectureDiagramProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [simulating, setSimulating] = useState<boolean>(false);

  useEffect(() => {
    if (!simulating) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        if (prev >= stages.length - 1) {
          setSimulating(false);
          return prev;
        }
        return prev + 1;
      });
    }, 850);
    return () => window.clearInterval(timer);
  }, [simulating, stages.length]);

  const handleSimulate = () => {
    setActiveIndex(0);
    setSimulating(true);
  };

  const activeStage = stages[activeIndex] ?? stages[0];

  return (
    <div className="rounded-2xl border border-[#343329] bg-[#0D0D0B]/90 p-4 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-[#FFD43B]">
            Interactive Architecture Flow
          </p>
          <p className="mt-0.5 text-xs text-[#A9A69B]">
            Click any stage node or run the flow simulation to inspect each step.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSimulate}
            disabled={simulating}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#FFD43B]/35 bg-[#FFD43B]/10 px-3 py-1.5 font-mono text-[11px] text-[#FFF8E7] transition-colors hover:bg-[#FFD43B]/20 disabled:opacity-60"
          >
            <Play className="h-3 w-3 text-[#FFD43B]" />
            <span>{simulating ? "Tracing Flow..." : "Trace Flow"}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSimulating(false);
              setActiveIndex(0);
            }}
            aria-label="Reset diagram selection"
            className="inline-flex items-center justify-center rounded-lg border border-[#343329] bg-[#171713] p-1.5 text-[#A9A69B] hover:text-[#FFF8E7] transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Pipeline Nodes */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
        {stages.map((stage, idx) => {
          const isActive = idx === activeIndex;
          const isReached = idx <= activeIndex;

          return (
            <div key={stage.id} className="flex items-center gap-2 sm:gap-2.5">
              <motion.button
                type="button"
                onClick={() => {
                  setSimulating(false);
                  setActiveIndex(idx);
                }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className={`relative rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                  isActive
                    ? "bg-[#FFD43B]/12 text-[#FFF8E7]"
                    : isReached
                    ? "border-[#343329] bg-[#171713] text-[#F7F4EA]"
                    : "border-[#343329]/80 bg-[#171713]/50 text-[#A9A69B] hover:border-[#FFD43B]/40 hover:text-[#FFF8E7]"
                }`}
                style={
                  isActive
                    ? {
                        borderColor: accentHex,
                        boxShadow: `0 0 22px ${accentHex}44`,
                      }
                    : undefined
                }
              >
                <span className="block font-mono text-[9px] uppercase tracking-widest text-[#A9A69B]">
                  0{idx + 1}
                </span>
                <span className="block font-[family-name:var(--font-space-grotesk)] text-xs sm:text-sm font-semibold whitespace-nowrap">
                  {stage.label}
                </span>
              </motion.button>

              {idx < stages.length - 1 && (
                <ArrowRight
                  className={`h-3.5 w-3.5 shrink-0 transition-colors ${
                    idx < activeIndex ? "text-[#FFD43B]" : "text-[#A9A69B]/50"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Selected Stage Inspector */}
      {activeStage && (
        <motion.div
          key={activeStage.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="rounded-xl border border-[#343329] bg-[#171713]/85 p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#FFF8E7]">
              Stage 0{activeIndex + 1}: {activeStage.label}
            </span>
            <span
              className="rounded-md border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider"
              style={{
                borderColor: `${accentHex}55`,
                backgroundColor: `${accentHex}18`,
                color: "#FFF8E7",
              }}
            >
              {activeStage.tech}
            </span>
          </div>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#F7F4EA]/85">
            {activeStage.summary}
          </p>
        </motion.div>
      )}
    </div>
  );
}

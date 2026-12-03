"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-[#343329] bg-[#0D0D0B] py-10">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
          <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-semibold text-[#FFF8E7]">
            {PORTFOLIO_PROFILE.name}
          </span>
          <span className="text-[#A9A69B]/60">·</span>
          <a
            href={PORTFOLIO_PROFILE.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-[#A9A69B] hover:text-[#FFD43B] transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <a
            href={PORTFOLIO_PROFILE.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-[#A9A69B] hover:text-[#FFD43B] transition-colors"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-2 rounded-lg border border-[#343329] bg-[#171713] px-3.5 py-1.5 font-mono text-xs text-[#F7F4EA] transition-colors hover:border-[#FFD43B]/50 hover:text-[#FFD43B]"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}

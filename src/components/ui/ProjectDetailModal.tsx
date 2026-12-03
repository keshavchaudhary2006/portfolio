"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  GitFork,
  Globe,
  Layers,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import type { PortfolioProject } from "@/types/projects";
import { ArchitectureDiagram } from "@/components/ui/ArchitectureDiagram";

interface ProjectDetailModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl glass-panel border border-[#343329] shadow-[0_25px_90px_rgba(0,0,0,0.88)]"
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-[#343329] bg-[#0D0D0B]/95 backdrop-blur-xl px-6 py-5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FFD43B]">
                    {project.categoryLabel}
                  </span>
                  {project.isFork && (
                    <span className="inline-flex items-center gap-1 rounded-md border border-[#FFC857]/35 bg-[#FFC857]/12 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#FFF8E7]">
                      <GitFork className="h-3 w-3 text-[#FFC857]" />
                      <span>
                        Fork{project.forkedFrom ? ` · ${project.forkedFrom}` : ""}
                      </span>
                    </span>
                  )}
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold text-[#FFF8E7] break-words"
                >
                  {project.displayTitle}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-[#A9A69B] break-all">
                  {project.name} · {project.subtitle}
                </p>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#343329] bg-[#171713] text-[#A9A69B] hover:border-[#FFD43B]/50 hover:text-[#FFF8E7] transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-7">
              {/* Preview Banner when available */}
              {project.previewImage && (
                <div className="overflow-hidden rounded-xl border border-[#343329] bg-[#0D0D0B]">
                  <Image
                    src={project.previewImage}
                    alt={project.previewAlt}
                    width={800}
                    height={450}
                    className="w-full h-44 sm:h-60 object-cover"
                  />
                </div>
              )}

              {/* Verified Repo Telemetry Bar */}
              <div className="flex flex-wrap items-center gap-3 rounded-xl border border-[#343329] bg-[#171713]/80 px-4 py-3 font-mono text-xs text-[#F7F4EA]">
                {project.language && (
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#FFD43B]/35 bg-[#FFD43B]/10 px-2.5 py-1 text-[#FFF8E7]">
                    {project.language}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 text-[#F7F4EA]">
                  <Star className="h-3.5 w-3.5 text-[#FFD43B]" />
                  <span>{project.stars} stars</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#F7F4EA]">
                  <GitFork className="h-3.5 w-3.5 text-[#FFC857]" />
                  <span>{project.forks} forks</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#A9A69B]">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Updated {formatDate(project.updatedAt)}</span>
                </span>
              </div>

              {/* Overview & Problem Statement */}
              <div
                className={`grid grid-cols-1 ${
                  project.problemStatement ? "md:grid-cols-2" : ""
                } gap-6`}
              >
                <section className="rounded-xl border border-[#343329] bg-[#171713]/70 p-5">
                  <h4 className="font-mono text-xs uppercase tracking-widest text-[#FFD43B] mb-2.5">
                    Overview
                  </h4>
                  <p className="text-sm leading-relaxed text-[#F7F4EA]/90">
                    {project.overview}
                  </p>
                </section>

                {project.problemStatement && (
                  <section className="rounded-xl border border-[#343329] bg-[#171713]/70 p-5">
                    <h4 className="font-mono text-xs uppercase tracking-widest text-[#FFC857] mb-2.5">
                      Problem Statement
                    </h4>
                    <p className="text-sm leading-relaxed text-[#F7F4EA]/90">
                      {project.problemStatement}
                    </p>
                  </section>
                )}
              </div>

              {/* Technologies Used & GitHub Topics */}
              <section className="space-y-3">
                <h4 className="font-mono text-xs uppercase tracking-widest text-[#FFD43B]">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.length > 0 ? (
                    project.techStack.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg border border-[#343329] bg-[#171713] px-3 py-1.5 font-mono text-xs text-[#F7F4EA]"
                      >
                        {t}
                      </span>
                    ))
                  ) : (
                    <span className="font-mono text-xs text-[#A9A69B]">
                      No primary language or stack detected in repository metadata yet.
                    </span>
                  )}
                  {project.topics.map((topic) => (
                    <span
                      key={`topic-${topic}`}
                      className="rounded-lg border border-[#FFD43B]/25 bg-[#FFD43B]/10 px-3 py-1.5 font-mono text-xs text-[#FFF8E7]"
                    >
                      #{topic}
                    </span>
                  ))}
                </div>
              </section>

              {/* Main Features (only when documented) */}
              {project.features.length > 0 && (
                <section className="rounded-xl border border-[#343329] bg-[#171713]/70 p-5 space-y-3">
                  <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FFD43B]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Main Features</span>
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {project.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-[#F7F4EA]/90"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FFD43B] mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Architecture Explanation (only when supported by repo docs) */}
              {(project.architectureSummary || project.architectureFlow) && (
                <section className="space-y-3">
                  <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FFD43B]">
                    <Layers className="h-3.5 w-3.5" />
                    <span>Architecture</span>
                  </h4>
                  {project.architectureSummary && (
                    <p className="text-sm leading-relaxed text-[#F7F4EA]/90">
                      {project.architectureSummary}
                    </p>
                  )}
                  {project.architectureFlow && (
                    <ArchitectureDiagram
                      key={project.id}
                      stages={project.architectureFlow}
                      accentHex={project.accentHex}
                    />
                  )}
                </section>
              )}

              {/* README Summary */}
              <section className="rounded-xl border border-[#343329] bg-[#171713]/70 p-5 space-y-2.5">
                <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FFC857]">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>README Summary</span>
                </h4>
                <p className="text-sm leading-relaxed text-[#F7F4EA]/90">
                  {project.readmeSummary}
                </p>
              </section>

              {/* GitHub & Live Demo Links */}
              <section className="pt-4 border-t border-[#343329] flex flex-wrap items-center justify-between gap-4">
                <div className="min-w-0">
                  <h4 className="font-mono text-xs uppercase tracking-widest text-[#A9A69B]">
                    Repository &amp; Links
                  </h4>
                  <p className="mt-1 font-mono text-xs text-[#A9A69B] truncate">
                    {project.githubUrl}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {project.homepageUrl && (
                    <a
                      href={project.homepageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[#FFD43B]/40 bg-[#FFD43B]/12 px-4 py-2.5 font-mono text-xs font-semibold text-[#FFF8E7] hover:bg-[#FFD43B]/20 transition-colors"
                    >
                      <Globe className="h-4 w-4 text-[#FFD43B]" />
                      <span>Live Demo</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FFD43B] via-[#FFC857] to-[#F5B82E] px-5 py-2.5 font-mono text-xs font-semibold text-[#0D0D0B] shadow-[0_0_24px_rgba(255,212,59,0.3)] hover:shadow-[0_0_32px_rgba(255,212,59,0.45)] transition-shadow"
                  >
                    <GitBranch className="h-4 w-4" />
                    <span>Open GitHub Repository</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

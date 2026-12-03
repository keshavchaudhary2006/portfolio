"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Compass,
  Eye,
  GitBranch,
  GitFork,
  Globe,
  Layers,
  RefreshCw,
  RotateCcw,
  Search,
  Sparkles,
  Star,
} from "lucide-react";
import { GITHUB_FALLBACK_PROJECTS } from "@/data/githubFallback";
import type {
  PortfolioProject,
  ProjectCategory,
  ProjectsApiResponse,
} from "@/types/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectDetailModal } from "@/components/ui/ProjectDetailModal";
import { useAdaptiveMotion } from "@/hooks/useAdaptiveMotion";

const GLOW_MAP = {
  purple: "rgba(255, 212, 59, 0.22)",
  cyan: "rgba(255, 200, 87, 0.22)",
  blue: "rgba(245, 184, 46, 0.22)",
} as const;

type CategoryFilter = "all" | ProjectCategory;
type SortOption = "updated" | "stars";

function formatShortDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

function FlagshipHeroCard({
  project,
  onSelect,
}: {
  project: PortfolioProject;
  onSelect: (project: PortfolioProject) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { isMobile, isFinePointer, prefersReducedMotion } = useAdaptiveMotion();
  const canTilt = !isMobile && isFinePointer && !prefersReducedMotion;

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const rotateX = useSpring(rotateXRaw, { stiffness: 200, damping: 22 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 200, damping: 22 });
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${glowX}% ${glowY}%, ${GLOW_MAP[project.accent]}, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateXRaw.set((0.5 - py) * 5);
    rotateYRaw.set((px - 0.5) * 5);
    glowX.set(px * 100);
    glowY.set(py * 100);
  };

  const handleMouseLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: canTilt ? 1200 : undefined }}
    >
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={canTilt ? { rotateX, rotateY, transformStyle: "preserve-3d" } : undefined}
        className="group relative glass-panel glow-border rounded-3xl overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
      >
        <div
          aria-hidden="true"
          className="h-[2.5px] w-full bg-gradient-to-r from-[#FFD43B] via-[#FFC857] to-[#F5B82E]"
        />
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Cinematic Preview */}
          <div className="lg:col-span-6 relative border-b lg:border-b-0 lg:border-r border-[#343329] bg-[#0D0D0B]/70 overflow-hidden flex flex-col justify-between">
            {project.previewImage && (
              <div className="relative flex-1 min-h-[250px] sm:min-h-[310px]">
                <Image
                  src={project.previewImage}
                  alt={project.previewAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0B] via-transparent to-[#0D0D0B]/30" />
              </div>
            )}
            <div className="absolute left-5 top-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full glass-pill px-3.5 py-1 font-mono text-[10px] uppercase tracking-widest text-[#FFF8E7] border border-[#FFD43B]/45">
                <Sparkles className="h-3 w-3 text-[#FFD43B]" />
                <span>Flagship 01</span>
              </span>
              {project.language && (
                <span className="rounded-full glass-pill px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#FFC857]">
                  {project.language}
                </span>
              )}
            </div>
          </div>

          {/* Right Content & Architecture Strip */}
          <div
            className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between space-y-6"
            style={canTilt ? { transform: "translateZ(16px)" } : undefined}
          >
            <div>
              <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold tracking-tight text-[#FFF8E7]">
                {project.displayTitle}
              </h3>
              <p className="mt-1 font-mono text-xs sm:text-sm text-[#FFD43B]">
                {project.subtitle}
              </p>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F7F4EA]/90">
                {project.description}
              </p>

              {/* Inline Interactive Architecture Flow Preview */}
              {project.architectureFlow && (
                <div className="mt-5 rounded-xl border border-[#343329] bg-[#0D0D0B]/70 p-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#FFD43B] mb-2 flex items-center gap-1.5">
                    <Layers className="h-3 w-3" />
                    <span>Documented Pipeline</span>
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {project.architectureFlow.map((stage, idx) => (
                      <span
                        key={stage.id}
                        className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#F7F4EA]"
                      >
                        <span className="rounded-md border border-[#343329] bg-[#171713] px-2 py-0.5">
                          {stage.label}
                        </span>
                        {idx < project.architectureFlow!.length - 1 && (
                          <ArrowRight className="h-3 w-3 text-[#FFC857]" />
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Verified Highlights */}
              {project.features.length > 0 && (
                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.features.slice(0, 4).map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs text-[#F7F4EA]/90"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#FFD43B] mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Tech Badges */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.techStack.map((t, i) => (
                  <motion.span
                    key={t}
                    animate={canTilt ? { y: [0, i % 2 === 0 ? -1.5 : 1.5, 0] } : undefined}
                    transition={{ duration: 3 + (i % 3) * 0.5, repeat: Infinity, ease: "easeInOut" }}
                    className="rounded-md border border-[#343329] bg-[#171713] px-2.5 py-1 font-mono text-[11px] text-[#F7F4EA]"
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#343329] flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelect(project)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FFD43B] via-[#FFC857] to-[#F5B82E] px-5 py-2.5 font-mono text-xs font-semibold text-[#0D0D0B] shadow-[0_0_24px_rgba(255,212,59,0.28)] hover:shadow-[0_0_32px_rgba(255,212,59,0.45)] transition-shadow"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Inspect Architecture &amp; Details</span>
              </button>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#343329] bg-[#171713] px-4 py-2.5 font-mono text-xs text-[#F7F4EA] hover:border-[#FFD43B]/50 hover:text-[#FFF8E7] transition-colors"
              >
                <GitBranch className="h-3.5 w-3.5 text-[#FFD43B]" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

function FlagshipMajorCard({
  project,
  indexNumber,
  onSelect,
}: {
  project: PortfolioProject;
  indexNumber: string;
  onSelect: (project: PortfolioProject) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { isMobile, isFinePointer, prefersReducedMotion } = useAdaptiveMotion();
  const canTilt = !isMobile && isFinePointer && !prefersReducedMotion;

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const rotateX = useSpring(rotateXRaw, { stiffness: 210, damping: 20 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 210, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${glowX}% ${glowY}%, ${GLOW_MAP[project.accent]}, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateXRaw.set((0.5 - py) * 8);
    rotateYRaw.set((px - 0.5) * 8);
    glowX.set(px * 100);
    glowY.set(py * 100);
  };

  const handleMouseLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: canTilt ? 1100 : undefined }}
      className="h-full"
    >
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={canTilt ? { rotateX, rotateY, transformStyle: "preserve-3d" } : undefined}
        className="group relative h-full glass-panel glow-border rounded-3xl overflow-hidden flex flex-col justify-between shadow-[0_20px_70px_rgba(0,0,0,0.65)]"
      >
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-gradient-to-r from-[#FFC857] via-[#FFD43B] to-[#F5B82E] opacity-85"
        />
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        <div className="relative z-10 flex flex-col flex-1">
          {project.previewImage && (
            <div className="relative overflow-hidden border-b border-[#343329] bg-[#0D0D0B]/70">
              <Image
                src={project.previewImage}
                alt={project.previewAlt}
                width={800}
                height={450}
                className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0B] via-transparent to-transparent opacity-80" />
              <div className="absolute left-4 top-4 flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full glass-pill px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#FFF8E7] border border-[#FFD43B]/40">
                  <Sparkles className="h-3 w-3 text-[#FFD43B]" />
                  <span>Flagship {indexNumber}</span>
                </span>
              </div>
            </div>
          )}

          <div
            className="p-6 sm:p-7 flex flex-col flex-1 justify-between space-y-5"
            style={canTilt ? { transform: "translateZ(15px)" } : undefined}
          >
            <div>
              <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#FFF8E7]">
                {project.displayTitle}
              </h3>
              <p className="mt-0.5 font-mono text-xs text-[#FFC857]">
                {project.subtitle}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#F7F4EA]/90">
                {project.description}
              </p>

              {project.architectureFlow && (
                <div className="mt-4 rounded-xl border border-[#343329] bg-[#0D0D0B]/70 p-3">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#FFD43B] mb-2 flex items-center gap-1.5">
                    <Layers className="h-3 w-3" />
                    <span>System Flow</span>
                  </p>
                  <div className="flex flex-wrap items-center gap-1">
                    {project.architectureFlow.map((stage, idx) => (
                      <span
                        key={stage.id}
                        className="inline-flex items-center gap-1 font-mono text-[10px] text-[#F7F4EA]"
                      >
                        <span className="rounded border border-[#343329] bg-[#171713] px-1.5 py-0.5">
                          {stage.label}
                        </span>
                        {idx < project.architectureFlow!.length - 1 && (
                          <ArrowRight className="h-2.5 w-2.5 text-[#FFC857]" />
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.techStack.slice(0, 8).map((t, i) => (
                  <motion.span
                    key={t}
                    animate={canTilt ? { y: [0, i % 2 === 0 ? -1.5 : 1.5, 0] } : undefined}
                    transition={{ duration: 3.2 + (i % 3) * 0.4, repeat: Infinity, ease: "easeInOut" }}
                    className="rounded-md border border-[#343329] bg-[#171713] px-2.5 py-0.5 font-mono text-[10px] text-[#F7F4EA]"
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#343329] flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onSelect(project)}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FFD43B] via-[#FFC857] to-[#F5B82E] px-4 py-2.5 font-mono text-xs font-semibold text-[#0D0D0B] shadow-[0_0_20px_rgba(255,212,59,0.25)] hover:shadow-[0_0_28px_rgba(255,212,59,0.4)] transition-shadow"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Inspect &amp; Details</span>
              </button>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#343329] bg-[#171713] px-4 py-2.5 font-mono text-xs text-[#F7F4EA] hover:border-[#FFD43B]/50 hover:text-[#FFF8E7] transition-colors"
              >
                <GitBranch className="h-3.5 w-3.5 text-[#FFD43B]" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

function ProjectCard3D({
  project,
  index,
  onSelect,
  badgePrefix,
}: {
  project: PortfolioProject;
  index: number;
  onSelect: (project: PortfolioProject) => void;
  badgePrefix?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { isMobile, isFinePointer, prefersReducedMotion } = useAdaptiveMotion();
  const canTilt = !isMobile && isFinePointer && !prefersReducedMotion;

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const rotateX = useSpring(rotateXRaw, { stiffness: 220, damping: 20 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 220, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${glowX}% ${glowY}%, ${GLOW_MAP[project.accent]}, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rotateXRaw.set((0.5 - py) * 10);
    rotateYRaw.set((px - 0.5) * 10);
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
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.45,
        delay: Math.min((index % 6) * 0.06, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: canTilt ? 1100 : undefined }}
      className="h-full"
    >
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
        style={
          canTilt
            ? {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        className="group relative h-full glass-panel glow-border rounded-2xl overflow-hidden flex flex-col justify-between transition-shadow duration-300 hover:shadow-[0_24px_70px_rgba(0,0,0,0.75)]"
      >
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-gradient-to-r from-[#FFD43B]/75 via-[#FFC857]/75 to-[#F5B82E]/75 opacity-60 group-hover:opacity-100 transition-opacity"
        />

        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        <div className="relative z-10 flex flex-col flex-1">
          {project.previewImage ? (
            <div className="relative overflow-hidden border-b border-[#343329] bg-[#0D0D0B]/70">
              <Image
                src={project.previewImage}
                alt={project.previewAlt}
                width={800}
                height={450}
                className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0B] via-transparent to-transparent opacity-80" />
              <span className="absolute left-4 top-3.5 rounded-full glass-pill px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#FFD43B]">
                {badgePrefix ? `${badgePrefix} · ` : ""}
                {project.categoryLabel}
              </span>
            </div>
          ) : (
            <div className="relative border-b border-[#343329] bg-gradient-to-br from-[#171713] via-[#131310] to-[#0D0D0B] px-5 py-4 flex items-center justify-between gap-2">
              <span
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest ${
                  project.isFork
                    ? "border-[#F5B82E]/35 bg-[#F5B82E]/15 text-[#FFF8E7]"
                    : project.featured
                    ? "border-[#FFD43B]/40 bg-[#FFD43B]/15 text-[#FFD43B]"
                    : "border-[#FFC857]/30 bg-[#FFC857]/10 text-[#FFC857]"
                }`}
              >
                {badgePrefix ? `${badgePrefix} · ` : ""}
                {project.categoryLabel}
              </span>
              <Code2 className="h-4 w-4 text-[#A9A69B] group-hover:text-[#FFD43B] transition-colors" />
            </div>
          )}

          <div
            className="p-6 flex flex-col flex-1 justify-between"
            style={canTilt ? { transform: "translateZ(14px)" } : undefined}
          >
            <div>
              <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg sm:text-xl font-bold tracking-tight text-[#FFF8E7]">
                {project.displayTitle}
              </h3>

              <p className="mt-0.5 font-mono text-[11px] text-[#FFC857] truncate">
                {project.name}
              </p>

              {project.isFork && (
                <p className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-[#F5B82E]/30 bg-[#F5B82E]/10 px-2 py-0.5 font-mono text-[10px] text-[#FFF8E7]">
                  <GitFork className="h-3 w-3 shrink-0 text-[#F5B82E]" />
                  <span>
                    Forked{project.forkedFrom ? ` from ${project.forkedFrom}` : ""}
                  </span>
                </p>
              )}

              <p className="mt-3 text-sm leading-relaxed text-[#F7F4EA]/90 line-clamp-3">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3 font-mono text-[11px] text-[#A9A69B]">
                {project.language && (
                  <span className="inline-flex items-center gap-1.5 text-[#FFD43B]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FFD43B]" />
                    <span>{project.language}</span>
                  </span>
                )}
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3 w-3 text-[#FFC857]" />
                  <span>{project.stars}</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitFork className="h-3 w-3 text-[#F5B82E]" />
                  <span>{project.forks}</span>
                </span>
                <span>Updated {formatShortDate(project.updatedAt)}</span>
              </div>

              {project.techStack.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 7).map((t, badgeIdx) => (
                    <motion.span
                      key={t}
                      animate={
                        canTilt
                          ? { y: [0, badgeIdx % 2 === 0 ? -1.5 : 1.5, 0] }
                          : undefined
                      }
                      transition={{
                        duration: 3.2 + (badgeIdx % 3) * 0.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="rounded-md border border-[#343329] bg-[#171713] px-2 py-0.5 font-mono text-[10px] text-[#F7F4EA] transition-colors group-hover:border-[#FFD43B]/35"
                    >
                      {t}
                    </motion.span>
                  ))}
                  {project.techStack.length > 7 && (
                    <span className="rounded-md border border-[#343329] bg-[#171713]/70 px-2 py-0.5 font-mono text-[10px] text-[#A9A69B]">
                      +{project.techStack.length - 7}
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-[#343329] flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onSelect(project)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FFD43B] via-[#FFC857] to-[#F5B82E] px-3.5 py-2.5 font-mono text-xs font-semibold text-[#0D0D0B] shadow-[0_0_20px_rgba(255,212,59,0.25)] transition-all hover:shadow-[0_0_28px_rgba(255,212,59,0.4)]"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>View Details</span>
              </button>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#343329] bg-[#171713] px-3.5 py-2.5 font-mono text-xs text-[#F7F4EA] transition-colors hover:border-[#FFD43B]/50 hover:text-[#FFF8E7]"
              >
                <GitBranch className="h-3.5 w-3.5 text-[#FFD43B]" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              {project.homepageUrl && (
                <a
                  href={project.homepageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Live demo for ${project.displayTitle}`}
                  className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#FFD43B]/35 bg-[#FFD43B]/10 px-3 py-2.5 font-mono text-xs text-[#FFF8E7] transition-colors hover:bg-[#FFD43B]/20"
                >
                  <Globe className="h-3.5 w-3.5 text-[#FFD43B]" />
                  <span>Demo</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export function ProjectsSection() {
  const [projects, setProjects] = useState<PortfolioProject[]>(
    GITHUB_FALLBACK_PROJECTS
  );
  const [source, setSource] = useState<"github-api" | "fallback">("fallback");
  const [notice, setNotice] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [languageFilter, setLanguageFilter] = useState<string>("All");
  const [techFilter, setTechFilter] = useState<string>("All");
  const [sortBy, setSortBy] = useState<SortOption>("updated");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(12);

  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  const handleRefresh = async () => {
    if (refreshing) return;
    setRefreshing(true);
    try {
      const res = await fetch("/api/projects?refresh=1");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as ProjectsApiResponse;
      if (Array.isArray(data.projects) && data.projects.length > 0) {
        setProjects(data.projects);
        setSource(data.source);
        setNotice(data.notice ?? null);
      }
    } catch {
      setSource("fallback");
      setNotice(
        "Unable to sync live GitHub data right now. Showing verified repository snapshot."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/projects")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<ProjectsApiResponse>;
      })
      .then((data) => {
        if (!active) return;
        if (Array.isArray(data.projects) && data.projects.length > 0) {
          setProjects(data.projects);
          setSource(data.source);
          setNotice(data.notice ?? null);
        }
      })
      .catch(() => {
        if (!active) return;
        setSource("fallback");
        setNotice(
          "Unable to sync live GitHub data right now. Showing verified repository snapshot."
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const featuredList = useMemo(
    () => projects.filter((p) => p.category === "featured"),
    [projects]
  );

  const flagshipQuantara = featuredList.find((p) =>
    p.name.toLowerCase().includes("quantara")
  );
  const flagshipPulseRoute = featuredList.find((p) =>
    p.name.toLowerCase().includes("smart-traffic")
  );
  const flagshipLearnForge = featuredList.find(
    (p) => p.name.toLowerCase() === "learnforge"
  );
  const secondaryFeatured = featuredList.filter(
    (p) =>
      p.id !== flagshipQuantara?.id &&
      p.id !== flagshipPulseRoute?.id &&
      p.id !== flagshipLearnForge?.id
  );

  const counts = useMemo(
    () => ({
      total: projects.length,
      featured: featuredList.length,
      original: projects.filter((p) => p.category === "original").length,
      forked: projects.filter((p) => p.category === "forked").length,
    }),
    [projects, featuredList]
  );

  const languages = useMemo(() => {
    const set = new Set<string>();
    for (const p of projects) {
      if (p.language) set.add(p.language);
    }
    return ["All", ...[...set].sort()];
  }, [projects]);

  const technologies = useMemo(() => {
    const set = new Set<string>();
    for (const p of projects) {
      for (const t of p.techStack) set.add(t);
    }
    return ["All", ...[...set].sort()];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = projects.filter((p) => {
      if (categoryFilter !== "all" && p.category !== categoryFilter) {
        return false;
      }
      if (languageFilter !== "All" && p.language !== languageFilter) {
        return false;
      }
      if (techFilter !== "All" && !p.techStack.includes(techFilter)) {
        return false;
      }
      if (q) {
        const haystack = [
          p.name,
          p.displayTitle,
          p.subtitle,
          p.description,
          p.language ?? "",
          ...p.techStack,
          ...p.topics,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "stars") {
      return [...list].sort(
        (a, b) =>
          b.stars - a.stars ||
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      );
    }

    return [...list].sort((a, b) => {
      if (categoryFilter === "all" && !q) {
        const order = { featured: 0, original: 1, forked: 2 } as const;
        if (order[a.category] !== order[b.category]) {
          return order[a.category] - order[b.category];
        }
      }
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });
  }, [projects, categoryFilter, languageFilter, techFilter, searchQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginatedProjects = filteredProjects.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const resetFilters = () => {
    setCategoryFilter("all");
    setLanguageFilter("All");
    setTechFilter("All");
    setSearchQuery("");
    setSortBy("updated");
    setPage(1);
  };

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 border-t border-[#343329] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-0 h-96 w-96 rounded-full bg-[#FFD43B]/10 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-0 h-96 w-96 rounded-full bg-[#F5B82E]/10 blur-[150px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        {/* Top Heading & GitHub Sync Status */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeader
            index="01"
            eyebrow="Featured Projects"
            title="Flagship AI & full-stack systems."
            description="Five prioritized engineering projects led by Quantara AI, PulseRoute, and LearnForge—backed by verified GitHub documentation, interactive architecture diagrams, and complete repository transparency."
          />

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#all-projects"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#FFD43B]/35 bg-[#FFD43B]/12 px-3.5 py-1.5 font-mono text-xs text-[#FFF8E7] hover:bg-[#FFD43B]/20 transition-colors"
            >
              <Compass className="h-3.5 w-3.5 text-[#FFD43B]" />
              <span>Explore All {counts.total} Repos</span>
            </a>

            <span className="inline-flex items-center gap-2 rounded-full border border-[#343329] bg-[#171713] px-3.5 py-1.5 font-mono text-[11px] text-[#F7F4EA]">
              <span
                className={`h-2 w-2 rounded-full ${
                  source === "github-api"
                    ? "bg-[#FFD43B] shadow-[0_0_8px_#FFD43B]"
                    : "bg-[#FFC857]"
                }`}
              />
              <span>
                {loading
                  ? "Syncing GitHub..."
                  : source === "github-api"
                  ? "Live GitHub API"
                  : "Verified Snapshot"}
              </span>
            </span>

            <button
              type="button"
              onClick={() => void handleRefresh()}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#343329] bg-[#171713] px-3.5 py-1.5 font-mono text-xs text-[#F7F4EA] hover:border-[#FFD43B]/50 hover:text-[#FFF8E7] transition-colors disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              <span>{refreshing ? "Syncing..." : "Refresh"}</span>
            </button>
          </div>
        </div>

        {/* =================================================================
            PART A: FIVE FEATURED PROJECTS (3 MAJOR FLAGSHIPS + 2 ADDITIONAL)
           ================================================================= */}
        <div className="mt-12 space-y-6">
          {/* 1. Quantara AI — Full-width Cinematic Hero Card */}
          {flagshipQuantara && (
            <FlagshipHeroCard
              project={flagshipQuantara}
              onSelect={setSelectedProject}
            />
          )}

          {/* 2 & 3. PulseRoute & LearnForge — Dual Major Flagship Cards */}
          {(flagshipPulseRoute || flagshipLearnForge) && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {flagshipPulseRoute && (
                <FlagshipMajorCard
                  project={flagshipPulseRoute}
                  indexNumber="02"
                  onSelect={setSelectedProject}
                />
              )}
              {flagshipLearnForge && (
                <FlagshipMajorCard
                  project={flagshipLearnForge}
                  indexNumber="03"
                  onSelect={setSelectedProject}
                />
              )}
            </div>
          )}

          {/* 4 & 5. AI-Powered Resume Parser & Real-Time Threat Detection Engine */}
          {secondaryFeatured.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {secondaryFeatured.map((project, idx) => (
                <ProjectCard3D
                  key={project.id}
                  project={project}
                  index={idx}
                  badgePrefix={`Featured 0${idx + 4}`}
                  onSelect={setSelectedProject}
                />
              ))}
            </div>
          )}
        </div>

        {/* =================================================================
            PART B: EXPLORE ALL PROJECTS DIRECTORY (ALL 12 PUBLIC REPOS)
           ================================================================= */}
        <div id="all-projects" className="mt-24 pt-16 border-t border-[#343329]">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFD43B]">
                Complete GitHub Directory
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold text-[#FFF8E7]">
                Explore All Projects
              </h3>
              <p className="mt-2 text-sm text-[#A9A69B] max-w-2xl">
                Every public repository from{" "}
                <a
                  href="https://github.com/keshavchaudhary2006"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FFD43B] hover:underline"
                >
                  github.com/keshavchaudhary2006
                </a>
                —including original projects and clearly labeled forked repositories.
              </p>
            </div>

            <div className="font-mono text-xs text-[#F7F4EA]">
              Showing{" "}
              <span className="text-[#FFD43B] font-semibold">
                {filteredProjects.length}
              </span>{" "}
              of{" "}
              <span className="text-[#FFF8E7] font-semibold">{counts.total}</span>{" "}
              repositories
            </div>
          </div>

          {notice && (
            <div className="mt-6 rounded-xl border border-[#F5B82E]/30 bg-[#F5B82E]/10 px-4 py-3 flex items-start gap-2.5 text-xs text-[#FFF8E7]">
              <AlertTriangle className="h-4 w-4 shrink-0 text-[#FFD43B] mt-0.5" />
              <span>{notice}</span>
            </div>
          )}

          {/* Explorer Controls */}
          <div className="mt-8 glass-panel rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "all", label: "All Projects", count: counts.total },
                  { id: "featured", label: "Featured", count: counts.featured },
                  { id: "original", label: "Other Projects", count: counts.original },
                  { id: "forked", label: "Forked Repos", count: counts.forked },
                ] as const
              ).map((tab) => {
                const active = categoryFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setCategoryFilter(tab.id);
                      setPage(1);
                    }}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs font-semibold transition-all ${
                      active
                        ? "bg-gradient-to-r from-[#FFD43B] via-[#FFC857] to-[#F5B82E] text-[#0D0D0B] shadow-[0_0_22px_rgba(255,212,59,0.28)]"
                        : "border border-[#343329] bg-[#171713] text-[#F7F4EA] hover:border-[#FFD43B]/45 hover:text-[#FFF8E7]"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                        active
                          ? "bg-[#0D0D0B]/15 text-[#0D0D0B]"
                          : "bg-[#0D0D0B]/70 text-[#A9A69B]"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
              <label className="lg:col-span-5 relative block">
                <span className="sr-only">Search repositories</span>
                <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A9A69B]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search by project name, description, or tech..."
                  className="w-full rounded-xl border border-[#343329] bg-[#0D0D0B]/80 pl-10 pr-4 py-2.5 text-sm text-[#F7F4EA] placeholder:text-[#A9A69B]/70 focus:border-[#FFD43B]/65 focus:outline-none"
                />
              </label>

              <label className="lg:col-span-2 block">
                <span className="sr-only">Filter by language</span>
                <select
                  value={languageFilter}
                  onChange={(e) => {
                    setLanguageFilter(e.target.value);
                    setPage(1);
                  }}
                  className="w-full rounded-xl border border-[#343329] bg-[#171713] px-3 py-2.5 font-mono text-xs text-[#F7F4EA] focus:border-[#FFD43B]/65 focus:outline-none"
                >
                  {languages.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang === "All" ? "All Languages" : lang}
                    </option>
                  ))}
                </select>
              </label>

              <label className="lg:col-span-3 block">
                <span className="sr-only">Filter by technology</span>
                <select
                  value={techFilter}
                  onChange={(e) => {
                    setTechFilter(e.target.value);
                    setPage(1);
                  }}
                  className="w-full rounded-xl border border-[#343329] bg-[#171713] px-3 py-2.5 font-mono text-xs text-[#F7F4EA] focus:border-[#FFD43B]/65 focus:outline-none"
                >
                  {technologies.map((tech) => (
                    <option key={tech} value={tech}>
                      {tech === "All" ? "All Technologies" : tech}
                    </option>
                  ))}
                </select>
              </label>

              <label className="lg:col-span-2 block">
                <span className="sr-only">Sort repositories</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="w-full rounded-xl border border-[#343329] bg-[#171713] px-3 py-2.5 font-mono text-xs text-[#F7F4EA] focus:border-[#FFD43B]/65 focus:outline-none"
                >
                  <option value="updated">Sort: Recently Updated</option>
                  <option value="stars">Sort: GitHub Stars</option>
                </select>
              </label>
            </div>
          </div>

          {/* All Repositories Grid / Empty State */}
          {paginatedProjects.length === 0 ? (
            <div className="mt-10 glass-panel rounded-2xl p-10 text-center space-y-4">
              <p className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#FFF8E7]">
                No repositories match the current filters.
              </p>
              <p className="text-sm text-[#A9A69B]">
                Try clearing your search query or switching language/technology filters.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-2 rounded-xl border border-[#FFD43B]/40 bg-[#FFD43B]/15 px-4 py-2 font-mono text-xs text-[#FFF8E7] hover:bg-[#FFD43B]/25 transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#FFD43B]" />
                <span>Reset All Filters</span>
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {paginatedProjects.map((project, index) => (
                  <ProjectCard3D
                    key={project.id}
                    project={project}
                    index={index}
                    onSelect={setSelectedProject}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {/* Pagination */}
          {filteredProjects.length > 6 && (
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#343329] pt-6">
              <div className="flex items-center gap-2 font-mono text-xs text-[#A9A69B]">
                <span>Per page:</span>
                {[6, 12, 24].map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      setPageSize(size);
                      setPage(1);
                    }}
                    className={`rounded-lg px-2.5 py-1 border transition-colors ${
                      pageSize === size
                        ? "border-[#FFD43B]/50 bg-[#FFD43B]/15 text-[#FFF8E7]"
                        : "border-[#343329] bg-[#171713] text-[#A9A69B] hover:text-[#FFF8E7]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>

              {totalPages > 1 && (
                <div className="flex items-center gap-2 font-mono text-xs">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="rounded-lg border border-[#343329] bg-[#171713] px-3 py-1.5 text-[#F7F4EA] hover:border-[#FFD43B]/45 disabled:opacity-40"
                  >
                    Prev
                  </button>
                  <span className="text-[#A9A69B] px-2">
                    Page {safePage} / {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="rounded-lg border border-[#343329] bg-[#171713] px-3 py-1.5 text-[#F7F4EA] hover:border-[#FFD43B]/45 disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

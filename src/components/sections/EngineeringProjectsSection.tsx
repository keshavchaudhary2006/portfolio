"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Compass,
  FolderGit2,
  GitBranch,
  GitFork,
  Globe,
  Layers,
  Sparkles,
  Star,
} from "lucide-react";
import { GITHUB_FALLBACK_PROJECTS } from "@/data/githubFallback";
import type { PortfolioProject, ProjectsApiResponse } from "@/types/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArchitectureDiagram } from "@/components/ui/ArchitectureDiagram";
import { ProjectDetailModal } from "@/components/ui/ProjectDetailModal";
import { useAdaptiveMotion } from "@/hooks/useAdaptiveMotion";

function formatShortDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

export function EngineeringProjectsSection() {
  const [projects, setProjects] = useState<PortfolioProject[]>(
    GITHUB_FALLBACK_PROJECTS
  );
  const [selectedId, setSelectedId] = useState<string>(
    GITHUB_FALLBACK_PROJECTS[0]?.id ?? ""
  );
  const [modalProject, setModalProject] = useState<PortfolioProject | null>(
    null
  );
  const { prefersReducedMotion } = useAdaptiveMotion();

  useEffect(() => {
    let active = true;
    fetch("/api/projects")
      .then((res) =>
        res.ok ? (res.json() as Promise<ProjectsApiResponse>) : null
      )
      .then((data) => {
        if (!active || !data?.projects?.length) return;
        setProjects(data.projects);
      })
      .catch(() => {
        // Keep verified fallback repository snapshot
      });

    return () => {
      active = false;
    };
  }, []);

  const spotlightProjects = useMemo(() => {
    const featured = projects.filter((p) => p.category === "featured");
    return featured.length > 0 ? featured : projects.slice(0, 5);
  }, [projects]);

  const activeProject =
    spotlightProjects.find((p) => p.id === selectedId) ??
    projects.find((p) => p.id === selectedId) ??
    spotlightProjects[0] ??
    projects[0];

  const remainingRepositories = useMemo(
    () =>
      projects.filter(
        (p) => !spotlightProjects.some((sp) => sp.id === p.id)
      ),
    [projects, spotlightProjects]
  );

  if (!activeProject) return null;

  return (
    <section
      id="engineering-projects"
      className="relative py-24 sm:py-32 border-t border-[#343329] overflow-hidden"
    >
      {/* Subtle Golden Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#FFD43B]/10 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 rounded-full bg-[#F5B82E]/10 blur-[150px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeader
            index="05"
            eyebrow="Production Systems & Open Source"
            title="Engineering & AI Projects"
            description="Interactive architecture walkthroughs of my real AI/ML systems, full-stack platforms, and public GitHub repositories—each backed by verified codebases and documentation."
          />

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#all-projects"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#FFD43B]/35 bg-[#FFD43B]/12 px-3.5 py-2 font-mono text-xs text-[#FFF8E7] transition-colors hover:bg-[#FFD43B]/20"
            >
              <Compass className="h-3.5 w-3.5 text-[#FFD43B]" />
              <span>Filter All {projects.length} Repos</span>
            </a>

            <a
              href="https://github.com/keshavchaudhary2006?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#343329] bg-[#171713] px-3.5 py-2 font-mono text-xs text-[#F7F4EA] transition-colors hover:border-[#FFD43B]/50 hover:text-[#FFF8E7]"
            >
              <FolderGit2 className="h-3.5 w-3.5 text-[#FFC857]" />
              <span>GitHub Repositories</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Selector Tabs for Featured Engineering & AI Systems */}
        <div className="mt-10 flex flex-wrap gap-3">
          {spotlightProjects.map((project, idx) => {
            const active = project.id === activeProject.id;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedId(project.id)}
                className={`relative rounded-xl px-4 py-2.5 text-left transition-all ${
                  active
                    ? "border border-[#FFD43B]/55 bg-[#FFD43B]/12 text-[#FFF8E7] shadow-[0_0_24px_rgba(255,212,59,0.16)]"
                    : "border border-[#343329] bg-[#171713]/70 text-[#A9A69B] hover:border-[#FFD43B]/35 hover:text-[#FFF8E7]"
                }`}
              >
                <span className="block font-mono text-[10px] uppercase tracking-widest text-[#FFD43B]">
                  0{idx + 1} · {project.language ?? "Repository"}
                </span>
                <span className="block font-[family-name:var(--font-space-grotesk)] text-sm font-semibold">
                  {project.displayTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Recruiter Split Stage: Architecture Flow / Preview + System Brief */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Panel: Verified Preview + Interactive Pipeline Diagram */}
          <div className="lg:col-span-7 glass-panel glow-border rounded-2xl overflow-hidden flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#343329] px-5 py-3.5">
              <div className="flex items-center gap-2 font-mono text-xs text-[#F7F4EA]">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: activeProject.accentHex }}
                />
                <span>github.com/keshavchaudhary2006/{activeProject.name}</span>
              </div>
              <div className="flex items-center gap-3 font-mono text-[11px] text-[#A9A69B]">
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3 w-3 text-[#FFD43B]" />
                  <span>{activeProject.stars}</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitFork className="h-3 w-3 text-[#FFC857]" />
                  <span>{activeProject.forks}</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  <span>{formatShortDate(activeProject.updatedAt)}</span>
                </span>
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-5 flex-1 flex flex-col justify-between">
              {activeProject.previewImage ? (
                <div className="relative overflow-hidden rounded-xl border border-[#343329] bg-[#0D0D0B]">
                  <Image
                    src={activeProject.previewImage}
                    alt={activeProject.previewAlt}
                    width={800}
                    height={450}
                    className="h-52 sm:h-60 w-full object-cover"
                  />
                </div>
              ) : (
                <div className="rounded-xl border border-[#343329] bg-[#0D0D0B]/75 p-5 space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#FFD43B]">
                    Repository README Summary
                  </p>
                  <p className="text-sm leading-relaxed text-[#F7F4EA]/90">
                    {activeProject.readmeSummary}
                  </p>
                </div>
              )}

              {activeProject.architectureFlow ? (
                <ArchitectureDiagram
                  key={activeProject.id}
                  stages={activeProject.architectureFlow}
                  accentHex={activeProject.accentHex}
                />
              ) : (
                <div className="rounded-xl border border-[#343329] bg-[#0D0D0B]/75 p-5 space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#FFC857]">
                    Architecture &amp; Scope
                  </p>
                  <p className="text-sm leading-relaxed text-[#F7F4EA]/90">
                    {activeProject.architectureSummary ??
                      activeProject.overview}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel: Engineering Brief, Verified Capabilities & Links */}
          <div className="lg:col-span-5 glass-panel glow-border rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24 }}
                className="space-y-5"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[#FFC857]">
                      <Sparkles className="h-3.5 w-3.5 text-[#FFD43B]" />
                      <span>{activeProject.categoryLabel}</span>
                    </span>
                    {activeProject.isFork && (
                      <span className="inline-flex items-center gap-1 rounded border border-[#F5B82E]/35 bg-[#F5B82E]/10 px-2 py-0.5 font-mono text-[10px] text-[#FFF8E7]">
                        <GitFork className="h-3 w-3 text-[#F5B82E]" />
                        <span>Fork</span>
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#FFF8E7]">
                    {activeProject.displayTitle}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-[#FFD43B]">
                    {activeProject.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#F7F4EA]/90">
                    {activeProject.overview}
                  </p>
                </div>

                {activeProject.problemStatement && (
                  <div className="rounded-xl border border-[#343329] bg-[#0D0D0B]/70 p-4">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[#FFC857] mb-1.5">
                      Engineering Challenge
                    </p>
                    <p className="text-xs leading-relaxed text-[#F7F4EA]/85">
                      {activeProject.problemStatement}
                    </p>
                  </div>
                )}

                {activeProject.features.length > 0 && (
                  <div className="pt-4 border-t border-[#343329]">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#A9A69B] mb-2.5">
                      Verified Capabilities
                    </p>
                    <ul className="space-y-2">
                      {activeProject.features.slice(0, 5).map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs text-[#F7F4EA]/90"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#FFD43B] mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeProject.techStack.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {activeProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#343329] bg-[#171713] px-2.5 py-1 font-mono text-[11px] text-[#F7F4EA]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 pt-5 border-t border-[#343329] flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setModalProject(activeProject)}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FFD43B] via-[#FFC857] to-[#F5B82E] px-4 py-2.5 font-mono text-xs font-semibold text-[#0D0D0B] shadow-[0_0_24px_rgba(255,212,59,0.28)] hover:shadow-[0_0_32px_rgba(255,212,59,0.45)] transition-shadow"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Full Architecture Modal</span>
              </button>

              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#343329] bg-[#171713] px-4 py-2.5 font-mono text-xs text-[#F7F4EA] hover:border-[#FFD43B]/50 hover:text-[#FFF8E7] transition-colors"
              >
                <GitBranch className="h-3.5 w-3.5 text-[#FFD43B]" />
                <span>Repo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              {activeProject.homepageUrl && (
                <a
                  href={activeProject.homepageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#FFD43B]/35 bg-[#FFD43B]/10 px-3.5 py-2.5 font-mono text-xs text-[#FFF8E7] hover:bg-[#FFD43B]/20 transition-colors"
                >
                  <Globe className="h-3.5 w-3.5 text-[#FFD43B]" />
                  <span>Demo</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Additional Public GitHub Repositories Strip */}
        {remainingRepositories.length > 0 && (
          <div className="mt-10 glass-panel rounded-2xl p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#FFF8E7]">
                  Additional Public GitHub Repositories
                </h3>
                <p className="text-xs text-[#A9A69B]">
                  Click any repository below to inspect its summary, or open directly on GitHub.
                </p>
              </div>
              <span className="font-mono text-[11px] text-[#FFD43B]">
                {remainingRepositories.length} more repositories ·{" "}
                {projects.length} total public repos
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {remainingRepositories.map((repo) => (
                <motion.div
                  key={repo.id}
                  whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                  className="group rounded-xl border border-[#343329] bg-[#0D0D0B]/70 p-4 flex flex-col justify-between transition-colors hover:border-[#FFD43B]/45"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-md border px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider ${
                          repo.isFork
                            ? "border-[#F5B82E]/35 bg-[#F5B82E]/12 text-[#FFF8E7]"
                            : "border-[#FFD43B]/30 bg-[#FFD43B]/10 text-[#FFD43B]"
                        }`}
                      >
                        {repo.isFork ? "Forked Repo" : "Original"}
                      </span>
                      {repo.language && (
                        <span className="font-mono text-[10px] text-[#FFC857]">
                          {repo.language}
                        </span>
                      )}
                    </div>

                    <h4 className="mt-2.5 font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#FFF8E7] line-clamp-1">
                      {repo.displayTitle}
                    </h4>
                    <p className="mt-1 text-xs text-[#A9A69B] line-clamp-2 leading-relaxed">
                      {repo.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#343329] flex items-center justify-between gap-2 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setModalProject(repo)}
                      className="text-[#FFD43B] hover:underline"
                    >
                      Inspect
                    </button>
                    <a
                      href={repo.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#F7F4EA] hover:text-[#FFD43B] transition-colors"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>

      <ProjectDetailModal
        project={modalProject}
        onClose={() => setModalProject(null)}
      />
    </section>
  );
}

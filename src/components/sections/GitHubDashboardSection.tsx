"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Calendar,
  Code2,
  FolderGit2,
  GitFork,
  RefreshCw,
  Star,
  Users,
} from "lucide-react";
import {
  GITHUB_CONTRIBUTIONS_FALLBACK,
  GITHUB_PROFILE_FALLBACK,
} from "@/data/githubActivityFallback";
import { GITHUB_FALLBACK_PROJECTS } from "@/data/githubFallback";
import type {
  GitHubActivityResponse,
  GitHubContributionDay,
} from "@/types/github";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

function buildInitialData(): GitHubActivityResponse {
  const projects = GITHUB_FALLBACK_PROJECTS;
  const langCounts = new Map<string, number>();
  let withLang = 0;
  for (const p of projects) {
    if (p.language) {
      withLang += 1;
      langCounts.set(p.language, (langCounts.get(p.language) ?? 0) + 1);
    }
  }
  const colorMap: Record<string, string> = {
    Python: "#FFD43B",
    TypeScript: "#F5B82E",
    JavaScript: "#FFC857",
    CSS: "#FFF8E7",
  };

  return {
    profile: { ...GITHUB_PROFILE_FALLBACK },
    stats: {
      totalStars: projects.reduce((s, p) => s + p.stars, 0),
      totalForks: projects.reduce((s, p) => s + p.forks, 0),
      totalContributionsLastYear: GITHUB_CONTRIBUTIONS_FALLBACK.totalContributions,
      activeDaysLastYear: GITHUB_CONTRIBUTIONS_FALLBACK.days.filter(
        (d) => d.count > 0
      ).length,
      originalRepos: projects.filter((p) => !p.isFork).length,
      forkedRepos: projects.filter((p) => p.isFork).length,
    },
    languages: [...langCounts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([language, count]) => ({
        language,
        count,
        percentage: withLang > 0 ? Math.round((count / withLang) * 100) : 0,
        color: colorMap[language] ?? "#94a3b8",
      })),
    contributions: GITHUB_CONTRIBUTIONS_FALLBACK.days,
    recentRepos: [...projects]
      .sort(
        (a, b) =>
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      )
      .slice(0, 5)
      .map((p) => ({
        name: p.name,
        displayTitle: p.displayTitle,
        githubUrl: p.githubUrl,
        language: p.language,
        stars: p.stars,
        updatedAt: p.updatedAt,
        isFork: p.isFork,
      })),
    source: "fallback",
    fetchedAt: "2026-12-02T00:00:00Z",
  };
}

const LEVEL_COLORS = [
  "bg-[#171713] border-[#343329]",
  "bg-[#4A360B] border-[#755312]",
  "bg-[#8E6514] border-[#B68216]",
  "bg-[#F5B82E] border-[#FFC857]",
  "bg-[#FFD43B] border-[#FFF8E7] shadow-[0_0_8px_rgba(255,212,59,0.5)]",
] as const;

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function GitHubDashboardSection() {
  const [data, setData] = useState<GitHubActivityResponse>(() =>
    buildInitialData()
  );
  const [refreshing, setRefreshing] = useState(false);
  const [hoveredDay, setHoveredDay] = useState<GitHubContributionDay | null>(
    null
  );
  const [hoveredLang, setHoveredLang] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/github-activity")
      .then((res) => (res.ok ? (res.json() as Promise<GitHubActivityResponse>) : null))
      .then((payload) => {
        if (active && payload) setData(payload);
      })
      .catch(() => {
        // Keep verified fallback snapshot
      });

    return () => {
      active = false;
    };
  }, []);

  const handleRefresh = async () => {
    if (refreshing) return;
    setRefreshing(true);
    try {
      const res = await fetch("/api/github-activity?refresh=1");
      if (res.ok) {
        const payload = (await res.json()) as GitHubActivityResponse;
        setData(payload);
      }
    } finally {
      setRefreshing(false);
    }
  };

  // Group days into columns of 7 for the calendar heatmap
  const weeks = useMemo(() => {
    const cols: GitHubContributionDay[][] = [];
    for (let i = 0; i < data.contributions.length; i += 7) {
      cols.push(data.contributions.slice(i, i + 7));
    }
    return cols;
  }, [data.contributions]);

  return (
    <section
      id="github-activity"
      className="relative py-24 sm:py-32 border-t border-[#343329] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-1/4 h-80 w-80 rounded-full bg-[#FFD43B]/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-1/4 h-80 w-80 rounded-full bg-[#F5B82E]/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        {/* Header & Visit Profile CTA */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeader
            index="03"
            eyebrow="GitHub Activity & Profile"
            title="Live engineering telemetry & open-source activity."
            description="Verified GitHub statistics, contribution calendar, language distribution, and recently updated repositories from github.com/keshavchaudhary2006."
          />

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void handleRefresh()}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#343329] bg-[#171713] px-3.5 py-2.5 font-mono text-xs text-[#F7F4EA] hover:border-[#FFD43B]/50 hover:text-[#FFF8E7] transition-colors disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              <span>{refreshing ? "Syncing..." : "Sync GitHub"}</span>
            </button>

            <a
              href={data.profile.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FFD43B] via-[#FFC857] to-[#F5B82E] px-5 py-2.5 font-mono text-xs font-semibold text-[#0D0D0B] shadow-[0_0_24px_rgba(255,212,59,0.28)] hover:shadow-[0_0_32px_rgba(255,212,59,0.45)] transition-shadow"
            >
              <span>Visit GitHub Profile</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {data.notice && (
          <div className="mt-6 rounded-xl border border-[#F5B82E]/30 bg-[#F5B82E]/10 px-4 py-3 flex items-start gap-2.5 text-xs text-[#FFF8E7]">
            <AlertTriangle className="h-4 w-4 shrink-0 text-[#FFD43B] mt-0.5" />
            <span>{data.notice}</span>
          </div>
        )}

        {/* Profile Banner + 4 Animated Stat Cards */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Profile Identity Card */}
          <div className="lg:col-span-4 glass-panel glow-border rounded-2xl p-6 flex flex-col justify-between">
            <div className="flex items-center gap-4">
              <Image
                src={data.profile.avatarUrl}
                alt={`${data.profile.name} GitHub avatar`}
                width={60}
                height={60}
                className="h-14 w-14 rounded-2xl border border-[#FFD43B]/40 object-cover"
              />
              <div className="min-w-0">
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#FFF8E7] truncate">
                  {data.profile.name}
                </h3>
                <p className="font-mono text-xs text-[#FFD43B] truncate">
                  @{data.profile.username}
                </p>
                <span className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-[10px] text-[#A9A69B]">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      data.source === "github-live"
                        ? "bg-[#FFD43B] shadow-[0_0_8px_#FFD43B]"
                        : "bg-[#FFC857]"
                    }`}
                  />
                  <span>
                    {data.source === "github-live"
                      ? "GitHub REST API Live"
                      : "Verified GitHub Data"}
                  </span>
                </span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#343329] grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[#343329] bg-[#171713]/70 p-3">
                <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#A9A69B]">
                  <Users className="h-3 w-3 text-[#FFD43B]" />
                  <span>Followers</span>
                </span>
                <p className="mt-1 font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#FFF8E7]">
                  <AnimatedCounter target={data.profile.followers} />
                </p>
              </div>
              <div className="rounded-xl border border-[#343329] bg-[#171713]/70 p-3">
                <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#A9A69B]">
                  <Users className="h-3 w-3 text-[#FFC857]" />
                  <span>Following</span>
                </span>
                <p className="mt-1 font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#FFF8E7]">
                  <AnimatedCounter target={data.profile.following} />
                </p>
              </div>
            </div>
          </div>

          {/* 3 Metric Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
            <motion.div
              whileHover={{ y: -3 }}
              className="glass-panel glow-border rounded-2xl p-6 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#FFD43B]/35 bg-[#FFD43B]/12 text-[#FFD43B]">
                  <FolderGit2 className="h-5 w-5" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#A9A69B]">
                  Repositories
                </span>
              </div>
              <div className="mt-5">
                <p className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold text-[#FFF8E7]">
                  <AnimatedCounter target={data.profile.publicRepos} />
                </p>
                <p className="mt-1 text-xs text-[#A9A69B]">
                  {data.stats.originalRepos} original · {data.stats.forkedRepos} forked
                </p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -3 }}
              className="glass-panel glow-border rounded-2xl p-6 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#FFC857]/35 bg-[#FFC857]/12 text-[#FFC857]">
                  <Activity className="h-5 w-5" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#A9A69B]">
                  Last 12 Months
                </span>
              </div>
              <div className="mt-5">
                <p className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold text-[#FFD43B]">
                  <AnimatedCounter target={data.stats.totalContributionsLastYear} />
                </p>
                <p className="mt-1 text-xs text-[#A9A69B]">
                  Contributions across {data.stats.activeDaysLastYear} active days
                </p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -3 }}
              className="glass-panel glow-border rounded-2xl p-6 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#F5B82E]/35 bg-[#F5B82E]/12 text-[#F5B82E]">
                  <Star className="h-5 w-5" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#A9A69B]">
                  Stars &amp; Forks
                </span>
              </div>
              <div className="mt-5">
                <p className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold text-[#FFF8E7]">
                  <AnimatedCounter target={data.stats.totalStars} />
                </p>
                <p className="mt-1 text-xs text-[#A9A69B]">
                  Total stars · {data.stats.totalForks} repo forks
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Contribution Heatmap */}
        <div className="mt-6 glass-panel rounded-2xl p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#FFF8E7]">
                Public Contribution Activity
              </h3>
              <p className="text-xs text-[#A9A69B]">
                {data.stats.totalContributionsLastYear} contributions recorded over the past year
              </p>
            </div>

            <div className="rounded-lg border border-[#343329] bg-[#0D0D0B]/70 px-3 py-1.5 font-mono text-xs text-[#F7F4EA] min-w-[210px] text-center">
              {hoveredDay
                ? `${hoveredDay.date}: ${hoveredDay.count} contribution${
                    hoveredDay.count === 1 ? "" : "s"
                  }`
                : "Hover any cell to inspect daily count"}
            </div>
          </div>

          <div className="overflow-x-auto pb-2">
            <div className="inline-flex gap-1 min-w-max">
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-1">
                  {week.map((day) => {
                    const level = Math.min(4, Math.max(0, day.level));
                    return (
                      <button
                        key={day.date}
                        type="button"
                        onMouseEnter={() => setHoveredDay(day)}
                        onFocus={() => setHoveredDay(day)}
                        onMouseLeave={() => setHoveredDay(null)}
                        aria-label={`${day.date}: ${day.count} contributions`}
                        className={`h-3 w-3 rounded-[3px] border transition-transform hover:scale-125 ${LEVEL_COLORS[level]}`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-end gap-1.5 font-mono text-[10px] text-[#A9A69B]">
            <span>Less</span>
            {LEVEL_COLORS.map((cls, i) => (
              <span key={i} className={`h-2.5 w-2.5 rounded-[2px] border ${cls}`} />
            ))}
            <span>More</span>
          </div>
        </div>

        {/* Bottom Split: Most-Used Languages + Recently Updated Repositories */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Most-Used Programming Languages */}
          <div className="lg:col-span-5 glass-panel rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FFD43B]">
                <Code2 className="h-4 w-4" />
                <span>Most-Used Languages</span>
              </div>
              <p className="mt-1 text-xs text-[#A9A69B]">
                Distribution across repositories with a primary detected language
              </p>

              {/* Multi-segment bar */}
              <div className="mt-5 h-3 w-full overflow-hidden rounded-full bg-[#0D0D0B] border border-[#343329] flex">
                {data.languages.map((lang) => (
                  <motion.div
                    key={lang.language}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lang.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    onMouseEnter={() => setHoveredLang(lang.language)}
                    onMouseLeave={() => setHoveredLang(null)}
                    style={{ backgroundColor: lang.color }}
                    className={`h-full transition-opacity ${
                      hoveredLang && hoveredLang !== lang.language
                        ? "opacity-35"
                        : "opacity-100"
                    }`}
                  />
                ))}
              </div>

              <div className="mt-6 space-y-3">
                {data.languages.map((lang) => (
                  <div
                    key={lang.language}
                    onMouseEnter={() => setHoveredLang(lang.language)}
                    onMouseLeave={() => setHoveredLang(null)}
                    className="flex items-center justify-between rounded-xl border border-[#343329] bg-[#171713]/70 px-3.5 py-2.5 transition-colors hover:border-[#FFD43B]/40"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: lang.color }}
                      />
                      <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-semibold text-[#FFF8E7]">
                        {lang.language}
                      </span>
                    </div>
                    <div className="font-mono text-xs text-[#F7F4EA]">
                      <span>{lang.count} repos</span>
                      <span className="text-[#A9A69B] mx-1.5">·</span>
                      <span className="text-[#FFD43B]">{lang.percentage}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recently Updated Repositories */}
          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-7">
            <div className="flex items-center justify-between gap-2 mb-5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FFC857]">
                <Calendar className="h-4 w-4" />
                <span>Recently Updated Repositories</span>
              </div>
              <a
                href={`${data.profile.profileUrl}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] text-[#FFD43B] hover:underline inline-flex items-center gap-1"
              >
                <span>All on GitHub</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>

            <div className="space-y-3">
              {data.recentRepos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-xl border border-[#343329] bg-[#171713]/70 px-4 py-3.5 transition-all hover:border-[#FFD43B]/45 hover:bg-[#171713]"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#FFF8E7] truncate">
                        {repo.displayTitle}
                      </span>
                      {repo.isFork && (
                        <span className="inline-flex items-center gap-1 rounded border border-[#F5B82E]/35 bg-[#F5B82E]/10 px-1.5 py-0.5 font-mono text-[9px] uppercase text-[#FFF8E7]">
                          <GitFork className="h-2.5 w-2.5 text-[#F5B82E]" />
                          <span>Fork</span>
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 font-mono text-[11px] text-[#A9A69B] truncate">
                      {repo.name}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 font-mono text-[11px] text-[#A9A69B]">
                    {repo.language && (
                      <span className="hidden sm:inline text-[#FFD43B]">
                        {repo.language}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3 w-3 text-[#FFC857]" />
                      <span>{repo.stars}</span>
                    </span>
                    <span className="hidden md:inline">
                      {formatDate(repo.updatedAt)}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#A9A69B] group-hover:text-[#FFD43B] transition-colors" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import {
  GITHUB_CONTRIBUTIONS_FALLBACK,
  GITHUB_PROFILE_FALLBACK,
} from "@/data/githubActivityFallback";
import { getPortfolioProjects } from "@/lib/githubProjects";
import type {
  GitHubActivityResponse,
  GitHubContributionDay,
  GitHubLanguageStat,
} from "@/types/github";

const GITHUB_USERNAME = "keshavchaudhary2006";
const CACHE_TTL_MS = 10 * 60 * 1000;

const LANGUAGE_COLORS: Record<string, string> = {
  Python: "#FFD43B",
  TypeScript: "#F5B82E",
  JavaScript: "#FFC857",
  CSS: "#FFF8E7",
  HTML: "#A9A69B",
};

let activityCache: { expiresAt: number; payload: GitHubActivityResponse } | null = null;

function buildGitHubHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "keshav-chaudhary-portfolio",
  };
  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

async function fetchLiveContributions(): Promise<{
  totalContributions: number;
  days: GitHubContributionDay[];
} | null> {
  try {
    const res = await fetch(
      `https://github.com/users/${GITHUB_USERNAME}/contributions`,
      {
        headers: { "User-Agent": "keshav-chaudhary-portfolio" },
        next: { revalidate: 600 },
      }
    );
    if (!res.ok) return null;
    const html = await res.text();

    const totalStr =
      html.match(/([\d,]+)\s+contributions?\s+in the last year/i)?.[1] ?? null;
    if (!totalStr) return null;
    const totalContributions = Number(totalStr.replace(/,/g, ""));

    const tipCounts = new Map<string, number>();
    const tipRegex = /<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]+)<\/tool-tip>/g;
    let tm: RegExpExecArray | null;
    while ((tm = tipRegex.exec(html)) !== null) {
      const id = tm[1];
      const text = tm[2].trim();
      const numMatch = text.match(/^(\d+)\s+contribution/i);
      tipCounts.set(id, numMatch ? Number(numMatch[1]) : 0);
    }

    const days: GitHubContributionDay[] = [];
    const tdRegex = /<td\b[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g;
    let cm: RegExpExecArray | null;
    while ((cm = tdRegex.exec(html)) !== null) {
      const tag = cm[0];
      const date = cm[1];
      const id = tag.match(/\bid="([^"]+)"/)?.[1] ?? "";
      const level = Number(tag.match(/\bdata-level="(\d)"/)?.[1] ?? "0");
      const count = tipCounts.get(id) ?? 0;
      days.push({ date, level, count });
    }

    days.sort((a, b) => a.date.localeCompare(b.date));
    return days.length > 0 ? { totalContributions, days } : null;
  } catch {
    return null;
  }
}

async function fetchLiveUserProfile(): Promise<{
  publicRepos: number;
  followers: number;
  following: number;
  avatarUrl: string;
  name: string;
} | null> {
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
      headers: buildGitHubHeaders(),
      next: { revalidate: 600 },
    });
    if (!res.ok) return null;

    const data = (await res.json()) as {
      public_repos?: number;
      followers?: number;
      following?: number;
      avatar_url?: string;
      name?: string | null;
    };

    return {
      publicRepos: data.public_repos ?? GITHUB_PROFILE_FALLBACK.publicRepos,
      followers: data.followers ?? GITHUB_PROFILE_FALLBACK.followers,
      following: data.following ?? GITHUB_PROFILE_FALLBACK.following,
      avatarUrl: data.avatar_url ?? GITHUB_PROFILE_FALLBACK.avatarUrl,
      name: data.name ?? GITHUB_PROFILE_FALLBACK.name,
    };
  } catch {
    return null;
  }
}

export async function getGitHubActivity(options?: {
  forceRefresh?: boolean;
}): Promise<GitHubActivityResponse> {
  const now = Date.now();
  if (!options?.forceRefresh && activityCache && activityCache.expiresAt > now) {
    return activityCache.payload;
  }

  const [projectsData, liveUser, liveContribs] = await Promise.all([
    getPortfolioProjects({ forceRefresh: options?.forceRefresh }),
    fetchLiveUserProfile(),
    fetchLiveContributions(),
  ]);

  const projects = projectsData.projects;
  const totalStars = projects.reduce((sum, p) => sum + p.stars, 0);
  const totalForks = projects.reduce((sum, p) => sum + p.forks, 0);
  const originalRepos = projects.filter((p) => !p.isFork).length;
  const forkedRepos = projects.filter((p) => p.isFork).length;

  // Compute most-used programming languages strictly from repository primary language data
  const langCounts = new Map<string, number>();
  let reposWithLanguage = 0;
  for (const p of projects) {
    if (p.language) {
      reposWithLanguage += 1;
      langCounts.set(p.language, (langCounts.get(p.language) ?? 0) + 1);
    }
  }

  const languages: GitHubLanguageStat[] = [...langCounts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([language, count]) => ({
      language,
      count,
      percentage:
        reposWithLanguage > 0
          ? Math.round((count / reposWithLanguage) * 100)
          : 0,
      color: LANGUAGE_COLORS[language] ?? "#94a3b8",
    }));

  const recentRepos = [...projects]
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
    }));

  const contribSource = liveContribs ?? GITHUB_CONTRIBUTIONS_FALLBACK;
  const activeDaysLastYear = contribSource.days.filter((d) => d.count > 0).length;

  const isFullyLive = Boolean(liveUser) && projectsData.source === "github-api";
  const notice = !isFullyLive
    ? liveContribs
      ? "Live GitHub contribution calendar active; repository/follower metadata backed by verified snapshot due to public REST API rate limit."
      : "Live GitHub REST API rate-limited; displaying verified GitHub profile and contribution snapshot."
    : undefined;

  const payload: GitHubActivityResponse = {
    profile: {
      username: GITHUB_PROFILE_FALLBACK.username,
      name: liveUser?.name ?? GITHUB_PROFILE_FALLBACK.name,
      avatarUrl: liveUser?.avatarUrl ?? GITHUB_PROFILE_FALLBACK.avatarUrl,
      profileUrl: GITHUB_PROFILE_FALLBACK.profileUrl,
      publicRepos: liveUser?.publicRepos ?? projects.length,
      followers: liveUser?.followers ?? GITHUB_PROFILE_FALLBACK.followers,
      following: liveUser?.following ?? GITHUB_PROFILE_FALLBACK.following,
    },
    stats: {
      totalStars,
      totalForks,
      totalContributionsLastYear: contribSource.totalContributions,
      activeDaysLastYear,
      originalRepos,
      forkedRepos,
    },
    languages,
    contributions: contribSource.days,
    recentRepos,
    source: isFullyLive ? "github-live" : "fallback",
    fetchedAt: new Date().toISOString(),
    notice,
  };

  activityCache = {
    expiresAt: now + (isFullyLive ? CACHE_TTL_MS : 60 * 1000),
    payload,
  };

  return payload;
}

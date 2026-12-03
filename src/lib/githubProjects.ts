import { GITHUB_FALLBACK_PROJECTS } from "@/data/githubFallback";
import type { PortfolioProject, ProjectCategory, ProjectsApiResponse } from "@/types/projects";

const GITHUB_USERNAME = "keshavchaudhary2006";
const CACHE_TTL_MS = 10 * 60 * 1000;

const FEATURED_PRIORITY_SLUGS = [
  "quantara-ai-sentiment-alpha-engine",
  "smart-traffic-and-street-safety-management-system-stsms-",
  "learnforge",
  "ai-powered-resume-parser",
  "real-time-ai-powered-threat-detection-engine",
];

interface GitHubRepoRaw {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  updated_at: string;
  default_branch?: string;
}

const KNOWN_TECH_KEYWORDS: Array<[RegExp, string]> = [
  [/\bnext\.?js\b/i, "Next.js"],
  [/\breact\b/i, "React"],
  [/\btypescript\b/i, "TypeScript"],
  [/\bjavascript\b/i, "JavaScript"],
  [/\bpython\b/i, "Python"],
  [/\bfastapi\b/i, "FastAPI"],
  [/\bflask\b/i, "Flask"],
  [/\bexpress(?:\.js)?\b/i, "Express.js"],
  [/\bnode\.?js\b/i, "Node.js"],
  [/\bpostgresql\b/i, "PostgreSQL"],
  [/\bmongodb\b/i, "MongoDB"],
  [/\bredis\b/i, "Redis"],
  [/\bpgvector\b/i, "pgvector"],
  [/\bchromadb\b/i, "ChromaDB"],
  [/\blangchain\b/i, "LangChain"],
  [/\byolov8\b/i, "YOLOv8"],
  [/\bopencv\b/i, "OpenCV"],
  [/\bpytorch\b/i, "PyTorch"],
  [/\bfinbert\b/i, "FinBERT"],
  [/\bstreamlit\b/i, "Streamlit"],
  [/\bdocker\b/i, "Docker"],
  [/\btailwind(?:\s*css)?\b/i, "Tailwind CSS"],
  [/\bsocket\.io\b/i, "Socket.IO"],
  [/\bffmpeg\b/i, "FFmpeg"],
  [/\bfaster-whisper\b/i, "Faster-Whisper"],
];

let cachedResult: { expiresAt: number; payload: ProjectsApiResponse } | null = null;

function buildGitHubHeaders(accept = "application/vnd.github+json"): HeadersInit {
  const headers: Record<string, string> = {
    Accept: accept,
    "User-Agent": "keshav-chaudhary-portfolio",
  };
  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

function isFeaturedRepo(name: string): boolean {
  const lower = name.toLowerCase();
  return FEATURED_PRIORITY_SLUGS.includes(lower);
}

function formatRepoTitle(name: string): string {
  return name
    .replace(/^-+|-+$/g, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function extractSummaryFromReadme(readme: string): string {
  const cleaned = readme
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/[*_`>#-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return cleaned.slice(0, 360) + (cleaned.length > 360 ? "..." : "");
}

function extractFeaturesFromReadme(readme: string): string[] {
  const lines = readme.split(/\r?\n/);
  const bullets: string[] = [];
  for (const line of lines) {
    const m = line.match(/^\s*[-*]\s+(?:\*\*)?([^*\n:]{4,90})(?:\*\*)?(?::\s*(.+))?$/);
    if (m) {
      const text = (m[2] ? `${m[1]}: ${m[2]}` : m[1])
        .replace(/[`*_[\]]/g, "")
        .trim();
      if (text.length > 6 && !/^https?:/i.test(text)) {
        bullets.push(text.slice(0, 140));
      }
      if (bullets.length >= 6) break;
    }
  }
  return bullets;
}

function extractTechStack(repo: GitHubRepoRaw, readme: string | null): string[] {
  const found = new Set<string>();
  if (repo.language) found.add(repo.language);
  if (Array.isArray(repo.topics)) {
    for (const t of repo.topics) found.add(t);
  }
  const source = `${repo.name} ${repo.description ?? ""} ${readme ?? ""}`;
  for (const [pattern, label] of KNOWN_TECH_KEYWORDS) {
    if (pattern.test(source)) found.add(label);
  }
  return [...found];
}

async function fetchRepoReadme(repo: GitHubRepoRaw): Promise<string | null> {
  try {
    const apiRes = await fetch(
      `https://api.github.com/repos/${GITHUB_USERNAME}/${encodeURIComponent(repo.name)}/readme`,
      {
        headers: buildGitHubHeaders("application/vnd.github.raw+json"),
        next: { revalidate: 600 },
      }
    );
    if (apiRes.ok) {
      return await apiRes.text();
    }
  } catch {
    // Fall through to raw.githubusercontent.com
  }

  const branch = repo.default_branch || "main";
  for (const b of [...new Set([branch, "main", "master"])]) {
    try {
      const rawRes = await fetch(
        `https://raw.githubusercontent.com/${GITHUB_USERNAME}/${encodeURIComponent(repo.name)}/${b}/README.md`,
        { next: { revalidate: 600 } }
      );
      if (rawRes.ok) {
        return await rawRes.text();
      }
    } catch {
      // Ignore individual branch failure
    }
  }

  return null;
}

async function fetchAllPublicReposFromGitHub(): Promise<GitHubRepoRaw[]> {
  const all: GitHubRepoRaw[] = [];
  let page = 1;

  while (true) {
    const url = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated&page=${page}`;
    const res = await fetch(url, {
      headers: buildGitHubHeaders(),
      next: { revalidate: 600 },
    });

    if (res.status === 403 || res.status === 429) {
      throw new Error(`GitHub API rate limit exceeded (${res.status})`);
    }
    if (!res.ok) {
      throw new Error(`GitHub API error (${res.status})`);
    }

    const batch = (await res.json()) as GitHubRepoRaw[];
    if (!Array.isArray(batch) || batch.length === 0) break;

    all.push(...batch);
    if (batch.length < 100) break;
    page += 1;
  }

  return all;
}

function buildCounts(projects: PortfolioProject[]) {
  return {
    total: projects.length,
    featured: projects.filter((p) => p.category === "featured").length,
    original: projects.filter((p) => p.category === "original").length,
    forked: projects.filter((p) => p.category === "forked").length,
  };
}

function sortProjects(projects: PortfolioProject[]): PortfolioProject[] {
  return [...projects].sort((a, b) => {
    const rank = (p: PortfolioProject) => {
      if (p.category === "featured") {
        const idx = FEATURED_PRIORITY_SLUGS.indexOf(p.name.toLowerCase());
        return idx === -1 ? 99 : idx;
      }
      if (p.category === "original") return 200;
      return 300;
    };
    const rA = rank(a);
    const rB = rank(b);
    if (rA !== rB) return rA - rB;
    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
  });
}

export async function getPortfolioProjects(options?: {
  forceRefresh?: boolean;
}): Promise<ProjectsApiResponse> {
  const now = Date.now();
  if (!options?.forceRefresh && cachedResult && cachedResult.expiresAt > now) {
    return cachedResult.payload;
  }

  try {
    const rawRepos = await fetchAllPublicReposFromGitHub();
    const fallbackByName = new Map(
      GITHUB_FALLBACK_PROJECTS.map((p) => [p.name.toLowerCase(), p])
    );

    const accents: Array<"purple" | "cyan" | "blue"> = ["purple", "cyan", "blue"];
    const accentHexMap = {
      purple: "#FFD43B",
      cyan: "#FFC857",
      blue: "#F5B82E",
    } as const;

    const normalized = await Promise.all(
      rawRepos.map(async (repo, idx): Promise<PortfolioProject> => {
        const existing = fallbackByName.get(repo.name.toLowerCase());
        const readme = await fetchRepoReadme(repo);
        const featured = !repo.fork && isFeaturedRepo(repo.name);
        const category: ProjectCategory = repo.fork
          ? "forked"
          : featured
          ? "featured"
          : "original";

        const extractedStack = extractTechStack(repo, readme);
        const mergedStack = existing
          ? [...new Set([...existing.techStack, ...extractedStack])]
          : extractedStack;

        const readmeSummary = readme
          ? extractSummaryFromReadme(readme)
          : existing?.readmeSummary ??
            (repo.description ||
              "Repository initialized on GitHub; README documentation not yet added.");

        const features =
          existing?.features && existing.features.length > 0
            ? existing.features
            : readme
            ? extractFeaturesFromReadme(readme)
            : [];

        const accent = existing?.accent ?? accents[idx % accents.length];

        return {
          id: repo.name,
          slug: repo.name,
          name: repo.name,
          displayTitle: existing?.displayTitle ?? formatRepoTitle(repo.name),
          subtitle:
            existing?.subtitle ??
            (repo.fork
              ? "Forked Public Repository"
              : repo.language
              ? `${repo.language} Repository`
              : "Public GitHub Repository"),
          description:
            repo.description?.trim() ||
            existing?.description ||
            (readme
              ? extractSummaryFromReadme(readme)
              : `Public GitHub repository ${repo.name}.`),
          githubUrl: repo.html_url,
          homepageUrl: repo.homepage?.trim() ? repo.homepage.trim() : null,
          language: repo.language,
          techStack: mergedStack,
          topics: Array.isArray(repo.topics) ? repo.topics : existing?.topics ?? [],
          stars: repo.stargazers_count ?? 0,
          forks: repo.forks_count ?? 0,
          updatedAt: repo.updated_at,
          featured,
          isFork: Boolean(repo.fork),
          forkedFrom: existing?.forkedFrom ?? null,
          category,
          categoryLabel:
            category === "featured"
              ? "Featured Project"
              : category === "forked"
              ? "Forked Repository"
              : "Original Project",
          readmeSummary,
          overview: existing?.overview ?? readmeSummary,
          problemStatement: existing?.problemStatement ?? null,
          features,
          architectureSummary: existing?.architectureSummary ?? null,
          architectureFlow: existing?.architectureFlow ?? null,
          previewImage: existing?.previewImage ?? null,
          previewAlt: existing?.previewAlt ?? `${repo.name} preview`,
          accent,
          accentHex: accentHexMap[accent],
          hasDocumentation: Boolean(readme) || Boolean(existing?.hasDocumentation),
        };
      })
    );

    const sorted = sortProjects(normalized);
    const payload: ProjectsApiResponse = {
      projects: sorted,
      counts: buildCounts(sorted),
      source: "github-api",
      fetchedAt: new Date().toISOString(),
    };

    cachedResult = { expiresAt: now + CACHE_TTL_MS, payload };
    return payload;
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unable to reach GitHub REST API.";
    const sortedFallback = sortProjects(GITHUB_FALLBACK_PROJECTS);

    const fallbackPayload: ProjectsApiResponse = {
      projects: sortedFallback,
      counts: buildCounts(sortedFallback),
      source: "fallback",
      fetchedAt: new Date().toISOString(),
      notice: `Live GitHub API unavailable (${message}). Showing verified repository snapshot.`,
    };

    // Short cache (60s) on fallback before retrying live GitHub API
    cachedResult = { expiresAt: now + 60 * 1000, payload: fallbackPayload };
    return fallbackPayload;
  }
}

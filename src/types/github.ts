export interface GitHubContributionDay {
  date: string;
  level: number;
  count: number;
}

export interface GitHubLanguageStat {
  language: string;
  count: number;
  percentage: number;
  color: string;
}

export interface GitHubRecentRepo {
  name: string;
  displayTitle: string;
  githubUrl: string;
  language: string | null;
  stars: number;
  updatedAt: string;
  isFork: boolean;
}

export interface GitHubActivityResponse {
  profile: {
    username: string;
    name: string;
    avatarUrl: string;
    profileUrl: string;
    publicRepos: number;
    followers: number;
    following: number;
  };
  stats: {
    totalStars: number;
    totalForks: number;
    totalContributionsLastYear: number;
    activeDaysLastYear: number;
    originalRepos: number;
    forkedRepos: number;
  };
  languages: GitHubLanguageStat[];
  contributions: GitHubContributionDay[];
  recentRepos: GitHubRecentRepo[];
  source: "github-live" | "fallback";
  fetchedAt: string;
  notice?: string;
}

export type ProjectCategory = "featured" | "original" | "forked";

export interface ArchitectureStage {
  id: string;
  label: string;
  tech: string;
  summary: string;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  name: string;
  displayTitle: string;
  subtitle: string;
  description: string;
  githubUrl: string;
  homepageUrl: string | null;
  language: string | null;
  techStack: string[];
  topics: string[];
  stars: number;
  forks: number;
  updatedAt: string;
  featured: boolean;
  isFork: boolean;
  forkedFrom: string | null;
  category: ProjectCategory;
  categoryLabel: string;
  readmeSummary: string;
  overview: string;
  problemStatement: string | null;
  features: string[];
  architectureSummary: string | null;
  architectureFlow: ArchitectureStage[] | null;
  previewImage: string | null;
  previewAlt: string;
  accent: "purple" | "cyan" | "blue";
  accentHex: string;
  hasDocumentation: boolean;
}

export interface ProjectsApiResponse {
  projects: PortfolioProject[];
  counts: {
    total: number;
    featured: number;
    original: number;
    forked: number;
  };
  source: "github-api" | "fallback";
  fetchedAt: string;
  notice?: string;
}

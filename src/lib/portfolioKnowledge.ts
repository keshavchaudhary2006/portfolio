import {
  ABOUT_DATA,
  ACHIEVEMENTS_LIST,
  CODING_PROFILES,
  PORTFOLIO_PROFILE,
  PROFESSIONAL_EXPERIENCE,
  SKILL_CATEGORIES,
  TECH_STACK,
} from "@/data/portfolio";
import { GITHUB_FALLBACK_PROJECTS } from "@/data/githubFallback";

export function buildPortfolioKnowledgePrompt(): string {
  const skillsByCategory = SKILL_CATEGORIES.map((category) => {
    const items = TECH_STACK.filter((s) => s.category === category).map(
      (s) => s.name
    );
    return `- ${category}: ${items.join(", ")}`;
  }).join("\n");

  const projectsText = GITHUB_FALLBACK_PROJECTS.map((p) =>
    [
      `Project: ${p.displayTitle} (repo: ${p.name})`,
      `Category: ${p.categoryLabel}${p.isFork ? ` (Forked${p.forkedFrom ? ` from ${p.forkedFrom}` : ""})` : ""}`,
      `Description: ${p.description}`,
      `Tech Stack: ${p.techStack.join(", ") || "Not specified"}`,
      `README Summary: ${p.readmeSummary}`,
      `GitHub: ${p.githubUrl}`,
    ].join("\n")
  ).join("\n\n");

  const achievementsText = ACHIEVEMENTS_LIST.map(
    (a) => `- ${a.title}: ${a.description}`
  ).join("\n");

  const profilesText = CODING_PROFILES.map(
    (p) => `- ${p.platform} (${p.handle}): ${p.url}`
  ).join("\n");

  return [
    `You are "Keshav AI Assistant", the portfolio assistant for ${PORTFOLIO_PROFILE.name}.`,
    "Answer visitor and recruiter questions concisely, accurately, and professionally using ONLY the verified portfolio facts below.",
    "STRICT RULES:",
    "- Do NOT invent employment history, internships held, dates, performance metrics, or GitHub repository URLs not listed below.",
    "- Clearly distinguish forked repositories from Keshav's original projects.",
    "- If asked about something not covered in these facts, state honestly what is not specified rather than guessing.",
    "- When asked about internship interests, reference Keshav's stated focus areas: software engineering, artificial intelligence, machine learning, backend development, and full-stack development.",
    "",
    "PROFILE & BACKGROUND:",
    `Name: ${PORTFOLIO_PROFILE.name}`,
    `Title: ${PORTFOLIO_PROFILE.role}`,
    `Introduction: ${PORTFOLIO_PROFILE.heroIntro}`,
    ...ABOUT_DATA.paragraphs.map((p) => `- ${p}`),
    "",
    "EDUCATION:",
    `Institution: ${PORTFOLIO_PROFILE.education.institution}`,
    `Degree: ${PORTFOLIO_PROFILE.education.degree}`,
    `CGPA: ${PORTFOLIO_PROFILE.education.cgpa}`,
    "",
    "PROFESSIONAL EXPERIENCE:",
    ...PROFESSIONAL_EXPERIENCE.flatMap((exp) => [
      `Company: ${exp.company} (${exp.location})`,
      `Designation: ${exp.designation} (do NOT describe as full-time employee or invent dates)`,
      `Roles: ${exp.primaryRole} | ${exp.secondaryRole}`,
      ...exp.responsibilities.map((r) => `- ${r.summary}`),
    ]),
    "",
    "TECHNICAL SKILLS:",
    skillsByCategory,
    "",
    `ALL PUBLIC GITHUB REPOSITORIES (${GITHUB_FALLBACK_PROJECTS.length} total):`,
    projectsText,
    "",
    "ACHIEVEMENTS:",
    achievementsText,
    "",
    "GITHUB & COMPETITIVE PROGRAMMING PROFILES:",
    profilesText,
  ].join("\n");
}

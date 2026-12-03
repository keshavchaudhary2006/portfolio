"use client";

import Link from "next/link";
import { ArrowLeft, Download, FileText, GraduationCap, Printer } from "lucide-react";
import {
  ABOUT_DATA,
  CRAFT_PILLARS,
  PORTFOLIO_PROFILE,
  PROFESSIONAL_EXPERIENCE,
  SKILL_CATEGORIES,
  TECH_STACK,
} from "@/data/portfolio";
import { GITHUB_FALLBACK_PROJECTS } from "@/data/githubFallback";
import { useResumeStatus } from "@/hooks/useResumeStatus";

export default function ResumePage() {
  const pdfStatus = useResumeStatus();
  const handleDownloadTxt = () => {
    const content = [
      PORTFOLIO_PROFILE.name.toUpperCase(),
      PORTFOLIO_PROFILE.role,
      "",
      "SUMMARY",
      PORTFOLIO_PROFILE.heroIntro,
      "",
      "EDUCATION",
      `${PORTFOLIO_PROFILE.education.institution} — ${PORTFOLIO_PROFILE.education.degree}`,
      `CGPA: ${PORTFOLIO_PROFILE.education.cgpa}`,
      "",
      "ACHIEVEMENTS & COMPETITIVE PROGRAMMING",
      "- 1000+ DSA problems solved",
      "- Codeforces Specialist",
      "- CodeChef 3-Star",
      "- Flipkart GRiD 8.0 Semifinalist",
      "- Amazon ML Summer School Finalist",
      "",
      "PROJECTS",
      ...GITHUB_FALLBACK_PROJECTS.filter((p) => p.featured).map(
        (p) =>
          `- ${p.displayTitle} (${p.subtitle}): ${p.description} [${p.techStack.join(", ")}]`
      ),
      "",
      "CORE FOCUS AREAS",
      ...CRAFT_PILLARS.map((p) => `- ${p.title}: ${p.description}`),
      "",
      "TECHNICAL STACK",
      ...SKILL_CATEGORIES.map((category) => {
        const items = TECH_STACK.filter((t) => t.category === category).map(
          (t) => t.name
        );
        return `- ${category}: ${items.join(", ")}`;
      }),
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Keshav_Chaudhary_Resume.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-screen bg-[#0D0D0B] text-[#F7F4EA] py-12 px-6 sm:px-8 print:bg-white print:text-black print:py-0">
      <div className="mx-auto max-w-3xl">
        {/* Top Action Bar (hidden when printing) */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-[#343329] bg-[#171713] px-4 py-2 font-mono text-xs text-[#F7F4EA] transition-colors hover:border-[#FFD43B]/50 hover:text-[#FFF8E7]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to 3D Portfolio</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            {pdfStatus.available && (
              <a
                href={pdfStatus.urlPath}
                download={pdfStatus.filename}
                type="application/pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-[#FFD43B]/45 bg-[#FFD43B]/15 px-4 py-2 font-mono text-xs font-semibold text-[#FFF8E7] hover:bg-[#FFD43B]/25 transition-colors"
              >
                <FileText className="h-3.5 w-3.5 text-[#FFD43B]" />
                <span>Download PDF</span>
              </a>
            )}

            <button
              type="button"
              onClick={handleDownloadTxt}
              className="inline-flex items-center gap-2 rounded-xl border border-[#343329] bg-[#171713] px-4 py-2 font-mono text-xs text-[#F7F4EA] transition-colors hover:border-[#FFD43B]/50 hover:text-[#FFF8E7]"
            >
              <Download className="h-3.5 w-3.5 text-[#FFC857]" />
              <span>Download (.txt)</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FFD43B] via-[#FFC857] to-[#F5B82E] px-4 py-2 font-mono text-xs font-semibold text-[#0D0D0B] shadow-[0_0_24px_rgba(255,212,59,0.28)]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save as PDF</span>
            </button>
          </div>
        </div>

        {/* Resume availability notice shown only when PDF has not been uploaded yet */}
        {pdfStatus.checked && !pdfStatus.available && (
          <div className="mb-6 rounded-xl border border-[#343329] bg-[#171713] px-4 py-3 text-xs text-[#F7F4EA] print:hidden">
            PDF resume not uploaded yet. Place{" "}
            <code className="font-mono text-[#FFD43B]">{pdfStatus.filename}</code> at{" "}
            <code className="font-mono text-[#FFD43B]">{pdfStatus.expectedLocation}</code>{" "}
            to enable direct PDF download at{" "}
            <code className="font-mono text-[#FFF8E7]">{pdfStatus.urlPath}</code>, or use{" "}
            <strong>Print / Save as PDF</strong> below.
          </div>
        )}

        {/* Resume Document */}
        <article className="glass-panel rounded-2xl p-8 sm:p-10 space-y-8 print:border-0 print:bg-white print:shadow-none print:p-0">
          <header className="border-b border-[#343329] pb-6 print:border-slate-300">
            <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold tracking-tight text-white print:text-black">
              {PORTFOLIO_PROFILE.name}
            </h1>
            <p className="mt-2 font-mono text-xs sm:text-sm text-[#FFD43B] print:text-slate-700">
              {PORTFOLIO_PROFILE.role}
            </p>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F7F4EA]/90 print:text-slate-800">
              {PORTFOLIO_PROFILE.heroIntro}
            </p>
          </header>

          {/* Education */}
          <section className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFD43B] print:text-slate-600">
              Education
            </h2>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 rounded-xl border border-[#343329] bg-[#171713]/75 p-4 print:border-slate-200 print:bg-slate-50">
              <div className="flex items-start gap-3">
                <GraduationCap className="h-5 w-5 text-[#FFD43B] mt-0.5 print:hidden" />
                <div>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-white print:text-black">
                    {PORTFOLIO_PROFILE.education.institution}
                  </h3>
                  <p className="text-sm text-[#F7F4EA]/90 print:text-slate-700">
                    {PORTFOLIO_PROFILE.education.degree}
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs font-semibold text-[#FFD43B] print:text-black">
                CGPA: {PORTFOLIO_PROFILE.education.cgpa}
              </span>
            </div>
          </section>

          {/* Achievements & Competitive Programming */}
          <section className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFD43B] print:text-slate-600">
              Achievements &amp; Competitive Programming
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#F7F4EA]/90 print:text-slate-800">
              <li className="rounded-lg border border-[#343329] bg-[#171713]/75 px-3.5 py-2.5 print:border-slate-200">
                1000+ DSA problems solved
              </li>
              <li className="rounded-lg border border-[#343329] bg-[#171713]/75 px-3.5 py-2.5 print:border-slate-200">
                Codeforces Specialist · CodeChef 3-Star
              </li>
              {ABOUT_DATA.recognitions.map((rec) => (
                <li
                  key={rec.title}
                  className="rounded-lg border border-[#343329] bg-[#171713]/75 px-3.5 py-2.5 print:border-slate-200"
                >
                  {rec.title} {rec.badge}
                </li>
              ))}
            </ul>
          </section>

          {/* Professional Experience */}
          <section className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFD43B] print:text-slate-600">
              Professional Experience
            </h2>
            {PROFESSIONAL_EXPERIENCE.map((exp) => (
              <div
                key={exp.id}
                className="rounded-xl border border-[#343329] bg-[#171713]/75 p-4 space-y-2.5 print:border-slate-200 print:bg-white"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-white print:text-black">
                      {exp.company}
                    </h3>
                    <p className="text-xs text-[#FFD43B] print:text-slate-700">
                      {exp.primaryRole} · {exp.secondaryRole}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#A9A69B] print:text-slate-600">
                    {exp.designation} · {exp.location}
                  </span>
                </div>
                <ul className="space-y-1.5 text-xs leading-relaxed text-[#F7F4EA]/90 print:text-slate-800">
                  {exp.responsibilities.map((r) => (
                    <li key={r.id}>• {r.summary}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Featured Projects */}
          <section className="space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFD43B] print:text-slate-600">
              Featured Projects
            </h2>
            <div className="space-y-3">
              {GITHUB_FALLBACK_PROJECTS.filter((p) => p.featured).map((project) => (
                <div
                  key={project.id}
                  className="rounded-xl border border-[#343329] bg-[#171713]/75 p-4 print:border-slate-200 print:bg-white"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-white print:text-black">
                      {project.displayTitle} — {project.subtitle}
                    </h3>
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[11px] text-[#FFD43B] underline print:text-black"
                      >
                        GitHub
                      </a>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F7F4EA]/90 print:text-slate-700">
                    {project.description}
                  </p>
                  {project.techStack.length > 0 && (
                    <p className="mt-2 font-mono text-[10px] text-[#A9A69B] print:text-slate-600">
                      {project.techStack.join(" · ")}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Core Disciplines */}
          <section className="space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFD43B] print:text-slate-600">
              Core Engineering Disciplines
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CRAFT_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className="rounded-xl border border-[#343329] bg-[#171713]/75 p-4 print:border-slate-200 print:bg-white"
                >
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-white print:text-black">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#A9A69B] print:text-slate-700">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Stack */}
          <section className="space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFD43B] print:text-slate-600">
              Technical Skills
            </h2>
            <div className="space-y-3">
              {SKILL_CATEGORIES.map((category) => {
                const items = TECH_STACK.filter((t) => t.category === category);
                return (
                  <div key={category} className="space-y-1.5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#A9A69B] print:text-slate-600">
                      {category}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {items.map((item) => (
                        <span
                          key={item.id}
                          className="rounded-lg border border-[#343329] bg-[#171713] px-3 py-1 font-mono text-xs text-[#F7F4EA] print:border-slate-300 print:bg-slate-100 print:text-black"
                        >
                          {item.name}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}

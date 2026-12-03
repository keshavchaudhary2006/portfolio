"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Code2,
  GraduationCap,
  Sparkles,
  Terminal,
  Trophy,
} from "lucide-react";
import {
  ACHIEVEMENTS_LIST,
  CODING_PROFILES,
  type AchievementItem,
  type CodingProfile,
} from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const ACHIEVEMENT_ICONS: Record<string, typeof Trophy> = {
  "flipkart-grid": Trophy,
  "amazon-ml": Sparkles,
  "codeforces-specialist": Terminal,
  "codechef-3star": Award,
  "dsa-1000": Code2,
  "iiit-lucknow": GraduationCap,
};

const ACCENT_STYLES = {
  purple: {
    badge: "border-[#FFD43B]/35 bg-[#FFD43B]/15 text-[#FFD43B]",
    glow: "rgba(255, 212, 59, 0.2)",
    counter: "text-[#FFD43B]",
  },
  cyan: {
    badge: "border-[#FFC857]/35 bg-[#FFC857]/15 text-[#FFC857]",
    glow: "rgba(255, 200, 87, 0.2)",
    counter: "text-[#FFC857]",
  },
  blue: {
    badge: "border-[#F5B82E]/35 bg-[#F5B82E]/15 text-[#F5B82E]",
    glow: "rgba(245, 184, 46, 0.2)",
    counter: "text-[#FFF8E7]",
  },
} as const;

function PlatformIcon({ id }: { id: CodingProfile["id"] }) {
  switch (id) {
    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case "codeforces":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
          <rect x="3" y="10" width="4.5" height="10" rx="1" />
          <rect x="9.75" y="4" width="4.5" height="16" rx="1" />
          <rect x="16.5" y="8" width="4.5" height="12" rx="1" />
        </svg>
      );
    case "codechef":
      return <Award className="h-5 w-5" />;
    case "leetcode":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
          <path d="M14.5 4.5 7 12l7.5 7.5" />
          <path d="M10.5 16.5h8" />
        </svg>
      );
  }
}

function AchievementCard({
  item,
  index,
}: {
  item: AchievementItem;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const styles = ACCENT_STYLES[item.accent];
  const Icon = ACHIEVEMENT_ICONS[item.id] ?? Trophy;

  const spotlight = useMotionTemplate`radial-gradient(240px circle at ${glowX}% ${glowY}%, ${styles.glow}, transparent 75%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    glowX.set(((e.clientX - rect.left) / rect.width) * 100);
    glowY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMove}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: index * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -4 }}
      className="group relative glass-panel glow-border rounded-2xl p-6 overflow-hidden flex flex-col justify-between"
    >
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-3">
          <span
            className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${styles.badge}`}
          >
            <Icon className="h-5 w-5" />
          </span>
          <span className="font-mono text-xs tracking-widest text-[#A9A69B]">
            {"//"}{item.index}
          </span>
        </div>

        {/* Highlight Value / Counter */}
        <div className="mt-5">
          {item.counter ? (
            <p
              className={`font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold tracking-tight ${styles.counter}`}
            >
              <AnimatedCounter
                target={item.counter.target}
                decimals={item.counter.decimals}
                suffix={item.counter.suffix}
              />
            </p>
          ) : (
            <span
              className={`inline-flex rounded-lg border px-3 py-1 font-mono text-xs uppercase tracking-widest ${styles.badge}`}
            >
              {item.badgeText}
            </span>
          )}
        </div>

        <h3 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#FFF8E7]">
          {item.title}
        </h3>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[#A9A69B]">
          {item.category}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#F7F4EA]/90">
          {item.description}
        </p>
      </div>
    </motion.article>
  );
}

function ProfileCard({
  profile,
  index,
}: {
  profile: CodingProfile;
  index: number;
}) {
  const styles = ACCENT_STYLES[profile.accent];

  return (
    <motion.a
      href={profile.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      whileHover={{ y: -4 }}
      className="group glass-panel glow-border rounded-2xl p-5 flex flex-col justify-between transition-colors hover:border-[#FFD43B]/40"
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${styles.badge}`}
        >
          <PlatformIcon id={profile.id} />
        </span>
        <ArrowUpRight className="h-4 w-4 text-[#A9A69B] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FFD43B]" />
      </div>

      <div className="mt-5">
        <h4 className="font-[family-name:var(--font-space-grotesk)] text-base font-bold text-[#FFF8E7]">
          {profile.platform}
        </h4>
        <p className="mt-0.5 font-mono text-xs text-[#FFD43B] truncate">
          {profile.handle}
        </p>
        <p className="mt-2 text-xs leading-relaxed text-[#A9A69B]">
          {profile.subtitle}
        </p>
      </div>
    </motion.a>
  );
}

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="relative py-24 sm:py-32 cyber-grid border-t border-[#343329] overflow-hidden"
    >
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#FFD43B]/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-[#F5B82E]/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          index="02"
          eyebrow="Achievements & Competitive Programming"
          title="Milestones in problem solving & engineering."
          description="National competition recognitions, competitive programming milestones, and academic standing at IIIT Lucknow."
        />

        {/* 6 Futuristic Achievement Cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {ACHIEVEMENTS_LIST.map((item, idx) => (
            <AchievementCard key={item.id} item={item} index={idx} />
          ))}
        </div>

        {/* Clickable Profile Cards */}
        <div className="mt-16">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFD43B]">
              Verified Coding &amp; Developer Profiles
            </h3>
            <span className="font-mono text-[11px] text-[#A9A69B]">
              Click any card to open profile
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CODING_PROFILES.map((profile, idx) => (
              <ProfileCard key={profile.id} profile={profile} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

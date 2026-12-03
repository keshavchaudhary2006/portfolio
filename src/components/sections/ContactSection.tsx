"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowUpRight,
  Award,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import { CODING_PROFILES, PORTFOLIO_PROFILE, type CodingProfile } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { DownloadResumeButton } from "@/components/ui/DownloadResumeButton";

const SOCIAL_ORDER: CodingProfile["id"][] = [
  "linkedin",
  "github",
  "leetcode",
  "codeforces",
  "codechef",
];

function SocialIcon({ id }: { id: CodingProfile["id"] }) {
  switch (id) {
    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case "codeforces":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <rect x="3" y="10" width="4.5" height="10" rx="1" />
          <rect x="9.75" y="4" width="4.5" height="16" rx="1" />
          <rect x="16.5" y="8" width="4.5" height="12" rx="1" />
        </svg>
      );
    case "codechef":
      return <Award className="h-4 w-4" />;
    case "leetcode":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
          <path d="M14.5 4.5 7 12l7.5 7.5" />
          <path d="M10.5 16.5h8" />
        </svg>
      );
  }
}

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot field

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [backendStatus, setBackendStatus] = useState<{
    checked: boolean;
    configured: boolean;
    provider: string | null;
    missingKeys: string[];
  }>({
    checked: false,
    configured: false,
    provider: null,
    missingKeys: [],
  });

  useEffect(() => {
    let active = true;
    fetch("/api/contact")
      .then((res) => res.json())
      .then(
        (data: {
          configured?: boolean;
          provider?: string | null;
          missingKeys?: string[];
        }) => {
          if (!active) return;
          setBackendStatus({
            checked: true,
            configured: Boolean(data.configured),
            provider: data.provider ?? null,
            missingKeys: Array.isArray(data.missingKeys) ? data.missingKeys : [],
          });
        }
      )
      .catch(() => {
        if (!active) return;
        setBackendStatus({
          checked: true,
          configured: false,
          provider: null,
          missingKeys: ["RESEND_API_KEY"],
        });
      });

    return () => {
      active = false;
    };
  }, []);

  const orderedProfiles = SOCIAL_ORDER.map((id) =>
    CODING_PROFILES.find((p) => p.id === id)
  ).filter((p): p is CodingProfile => Boolean(p));

  const validateClient = () => {
    if (name.trim().length < 2) return "Please enter your name (at least 2 characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return "Please enter a valid email address.";
    }
    if (subject.trim().length < 3) return "Please enter a subject (at least 3 characters).";
    if (message.trim().length < 10) {
      return "Please enter a message (at least 10 characters).";
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setSuccessMsg(null);

    const validationError = validateClient();
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          website,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        delivered?: boolean;
        configured?: boolean;
        missingKeys?: string[];
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.delivered) {
        if (data.configured === false) {
          setBackendStatus({
            checked: true,
            configured: false,
            provider: null,
            missingKeys: Array.isArray(data.missingKeys) ? data.missingKeys : [],
          });
        }
        setError(
          data.error ?? "Unable to send your message. Please try again later."
        );
        return;
      }

      setSuccessMsg(data.message ?? "Message sent! Thank you for reaching out.");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setWebsite("");
    } catch {
      setError("Network error while submitting the contact form.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    if (!PORTFOLIO_PROFILE.inquiryEmail) return;
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.inquiryEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 border-t border-white/[0.06] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 h-80 w-[36rem] rounded-full bg-gradient-to-r from-[#FFD43B]/15 via-[#FFC857]/12 to-[#F5B82E]/15 blur-[140px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          index="07"
          eyebrow="Contact"
          title="Let's build something impactful."
          description="Connect via LinkedIn, GitHub, or competitive programming platforms—or send a message through the validated contact endpoint."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Panel: Email + Interactive Social Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Glowing Direct Email Card */}
            <div className="glass-panel glow-border rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-widest text-[#FFD43B]">
                  Direct Email
                </span>
                <Mail className="h-4 w-4 text-[#FFD43B]" />
              </div>

              {PORTFOLIO_PROFILE.inquiryEmail ? (
                <div className="space-y-3">
                  <p className="font-mono text-xs sm:text-sm text-white break-all">
                    {PORTFOLIO_PROFILE.inquiryEmail}
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={`mailto:${PORTFOLIO_PROFILE.inquiryEmail}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FFD43B] via-[#FFC857] to-[#F5B82E] px-4 py-2 font-mono text-xs font-semibold text-[#0D0D0B] shadow-[0_0_20px_rgba(255,212,59,0.28)]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Email Keshav</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#343329] bg-[#171713] px-3.5 py-2 font-mono text-xs text-[#F7F4EA] hover:border-[#FFD43B]/50 transition-colors"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#FFD43B]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-xs text-[#A9A69B] leading-relaxed">
                  Direct email address has not been supplied yet. Set{" "}
                  <code className="font-mono text-[#FFF8E7]">inquiryEmail</code> in{" "}
                  <code className="font-mono text-[#FFF8E7]">src/data/portfolio.ts</code>{" "}
                  to activate the one-click email button.
                </div>
              )}

              <div className="pt-2 border-t border-white/[0.08]">
                <DownloadResumeButton variant="compact" className="w-full" />
              </div>
            </div>

            {/* Interactive Social Cards */}
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-widest text-[#A9A69B]">
                Profiles &amp; Platforms
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {orderedProfiles.map((profile) => (
                  <motion.a
                    key={profile.id}
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.99 }}
                    className="group glass-panel glow-border rounded-xl px-4 py-3.5 flex items-center justify-between gap-3 transition-colors hover:border-[#FFD43B]/40"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-[#FFD43B] group-hover:border-[#FFD43B]/50 group-hover:text-white transition-colors">
                        <SocialIcon id={profile.id} />
                      </span>
                      <div className="min-w-0">
                        <p className="font-[family-name:var(--font-space-grotesk)] text-sm font-semibold text-white">
                          {profile.platform}
                        </p>
                        <p className="font-mono text-[11px] text-[#A9A69B] truncate">
                          {profile.handle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A9A69B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FFD43B]" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Panel: Real Backend Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7 glass-panel glow-border rounded-2xl p-6 sm:p-8 space-y-5 shadow-[0_20px_70px_rgba(0,0,0,0.6)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
              <div>
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-white">
                  Send a Message
                </h3>
                <p className="mt-0.5 text-xs text-[#A9A69B]">
                  Validated and routed through <code className="font-mono text-[#F7F4EA]">/api/contact</code>
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px]">
                {!backendStatus.checked ? (
                  <span className="text-[#A9A69B]">Checking delivery...</span>
                ) : backendStatus.configured ? (
                  <>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FFD43B] shadow-[0_0_8px_#FFD43B]" />
                    <span className="text-[#FFD43B] uppercase">
                      Email Delivery Ready
                    </span>
                  </>
                ) : (
                  <>
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    <span className="text-amber-300">Backend Not Configured</span>
                  </>
                )}
              </div>
            </div>

            {backendStatus.checked && !backendStatus.configured && (
              <div className="rounded-xl border border-[#F5B82E]/30 bg-[#F5B82E]/10 px-4 py-3 flex items-start gap-2.5 text-xs text-[#FFF8E7]">
                <AlertTriangle className="h-4 w-4 shrink-0 text-[#FFD43B] mt-0.5" />
                <p className="leading-relaxed">
                  Recipient email is set to{" "}
                  <code className="font-mono text-[#FFD43B]">
                    {PORTFOLIO_PROFILE.inquiryEmail}
                  </code>
                  , but automated Resend delivery needs{" "}
                  <code className="font-mono text-[#FFD43B]">
                    {backendStatus.missingKeys.length > 0
                      ? backendStatus.missingKeys.join(", ")
                      : "RESEND_API_KEY"}
                  </code>{" "}
                  in <code className="font-mono text-[#FFD43B]">.env.local</code>.
                  Visitors can also use the{" "}
                  <strong className="text-[#FFD43B]">Email Keshav</strong>{" "}
                  button to send directly.
                </p>
              </div>
            )}

            {/* Honeypot field for spam bots (invisible to users & screen readers) */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="font-mono text-xs uppercase tracking-wider text-[#F7F4EA]">
                  Name
                </span>
                <input
                  type="text"
                  name="name"
                  disabled={submitting}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-[#343329] bg-[#0D0D0B]/80 px-4 py-3 text-sm text-[#F7F4EA] placeholder:text-[#A9A69B]/65 focus:border-[#FFD43B]/65 focus:outline-none disabled:opacity-60"
                />
              </label>

              <label className="block">
                <span className="font-mono text-xs uppercase tracking-wider text-[#F7F4EA]">
                  Email
                </span>
                <input
                  type="email"
                  name="email"
                  disabled={submitting}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="mt-2 w-full rounded-xl border border-[#343329] bg-[#0D0D0B]/80 px-4 py-3 text-sm text-[#F7F4EA] placeholder:text-[#A9A69B]/65 focus:border-[#FFD43B]/65 focus:outline-none disabled:opacity-60"
                />
              </label>
            </div>

            <label className="block">
              <span className="font-mono text-xs uppercase tracking-wider text-[#F7F4EA]">
                Subject
              </span>
              <input
                type="text"
                name="subject"
                disabled={submitting}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Internship opportunity, AI/ML project, or engineering role"
                className="mt-2 w-full rounded-xl border border-[#343329] bg-[#0D0D0B]/80 px-4 py-3 text-sm text-[#F7F4EA] placeholder:text-[#A9A69B]/65 focus:border-[#FFD43B]/65 focus:outline-none disabled:opacity-60"
              />
            </label>

            <label className="block">
              <span className="font-mono text-xs uppercase tracking-wider text-[#F7F4EA]">
                Message
              </span>
              <textarea
                rows={4}
                name="message"
                disabled={submitting}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message..."
                className="mt-2 w-full rounded-xl border border-[#343329] bg-[#0D0D0B]/80 px-4 py-3 text-sm text-[#F7F4EA] placeholder:text-[#A9A69B]/65 focus:border-[#FFD43B]/65 focus:outline-none resize-none disabled:opacity-60"
              />
            </label>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 flex items-start gap-2.5 text-xs text-rose-200"
              >
                <AlertTriangle className="h-4 w-4 shrink-0 text-rose-300 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {successMsg && (
              <div
                role="status"
                className="rounded-xl border border-[#FFD43B]/35 bg-[#FFD43B]/10 px-4 py-3 flex items-start gap-2.5 text-xs text-[#FFF8E7]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FFD43B] mt-0.5" />
                <span>{successMsg}</span>
              </div>
            )}

            <div className="pt-1">
              <MagneticButton type="submit" variant="primary" disabled={submitting}>
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Submit Message</span>
                  </>
                )}
              </MagneticButton>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

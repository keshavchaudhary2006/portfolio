"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowUpRight, Download, FileText, Loader2, X } from "lucide-react";
import { fetchResumeStatus, useResumeStatus } from "@/hooks/useResumeStatus";

interface DownloadResumeButtonProps {
  variant?: "nav" | "hero" | "compact";
  className?: string;
}

export function DownloadResumeButton({
  variant = "hero",
  className = "",
}: DownloadResumeButtonProps) {
  const status = useResumeStatus();
  const [checking, setChecking] = useState(false);
  const [showFallbackModal, setShowFallbackModal] = useState(false);

  const handleUnavailableClick = async () => {
    if (checking) return;
    setChecking(true);
    const latest = await fetchResumeStatus(true);
    setChecking(false);

    if (latest.available) {
      const link = document.createElement("a");
      link.href = latest.urlPath;
      link.download = latest.filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      return;
    }

    setShowFallbackModal(true);
  };

  useEffect(() => {
    if (!showFallbackModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowFallbackModal(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showFallbackModal]);

  const styles =
    variant === "nav"
      ? "inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#FFD43B]/40 bg-[#FFD43B]/12 px-3.5 py-2 font-mono text-xs font-medium text-[#FFF8E7] transition-all hover:border-[#FFD43B]/75 hover:bg-[#FFD43B]/20 hover:shadow-[0_0_24px_rgba(255,212,59,0.2)]"
      : variant === "compact"
      ? "inline-flex items-center justify-center gap-2 rounded-xl border border-[#FFD43B]/40 bg-[#FFD43B]/12 px-4 py-2.5 font-mono text-xs font-medium text-[#FFF8E7] transition-all hover:border-[#FFD43B]/75 hover:bg-[#FFD43B]/20"
      : "relative inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#343329] bg-[#171713]/85 px-6 py-3.5 text-sm font-medium text-[#FFF8E7] backdrop-blur-md transition-colors hover:border-[#FFD43B]/55 hover:bg-[#171713] hover:text-[#FFD43B]";

  if (status.available) {
    return (
      <a
        href={status.urlPath}
        download={status.filename}
        type="application/pdf"
        className={`${styles} ${className}`}
      >
        <Download className="h-3.5 w-3.5 text-[#FFD43B]" />
        <span>Download Resume</span>
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        disabled={checking}
        onClick={() => void handleUnavailableClick()}
        className={`${styles} ${className} disabled:opacity-70`}
      >
        {checking ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#FFD43B]" />
        ) : (
          <Download className="h-3.5 w-3.5 text-[#FFD43B]" />
        )}
        <span>Download Resume</span>
      </button>

      <AnimatePresence>
        {showFallbackModal && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-fallback-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
            onClick={() => setShowFallbackModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl glass-panel border border-[#343329] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.88)] space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#F5B82E]/35 bg-[#F5B82E]/15 text-[#FFD43B]">
                    <AlertCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <h3
                      id="resume-fallback-title"
                      className="font-[family-name:var(--font-space-grotesk)] text-base font-bold text-[#FFF8E7]"
                    >
                      Resume PDF Not Uploaded Yet
                    </h3>
                    <p className="font-mono text-[11px] text-[#A9A69B]">
                      {status.filename}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowFallbackModal(false)}
                  aria-label="Close resume notice"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#343329] bg-[#171713] text-[#A9A69B] hover:text-[#FFF8E7]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="text-sm leading-relaxed text-[#F7F4EA]/90">
                The downloadable PDF file has not been placed in{" "}
                <code className="font-mono text-xs text-[#FFD43B]">
                  {status.expectedLocation}
                </code>{" "}
                yet. You can view the structured web resume summary in the meantime.
              </p>

              <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowFallbackModal(false)}
                  className="rounded-xl border border-[#343329] bg-[#171713] px-4 py-2 font-mono text-xs text-[#F7F4EA] hover:text-[#FFF8E7]"
                >
                  Close
                </button>
                <Link
                  href="/resume"
                  onClick={() => setShowFallbackModal(false)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FFD43B] via-[#FFC857] to-[#F5B82E] px-4 py-2 font-mono text-xs font-semibold text-[#0D0D0B]"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>View Web Resume</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

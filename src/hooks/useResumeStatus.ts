"use client";

import { useEffect, useState } from "react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

export interface ResumeStatus {
  checked: boolean;
  available: boolean;
  urlPath: string;
  expectedLocation: string;
  filename: string;
}

const DEFAULT_STATUS: ResumeStatus = {
  checked: false,
  available: false,
  urlPath: PORTFOLIO_PROFILE.resume.urlPath,
  expectedLocation: `public/${PORTFOLIO_PROFILE.resume.publicPath}`,
  filename: PORTFOLIO_PROFILE.resume.downloadFilename,
};

let cachedPromise: Promise<ResumeStatus> | null = null;
const listeners = new Set<(status: ResumeStatus) => void>();

export function fetchResumeStatus(forceRefresh = false): Promise<ResumeStatus> {
  if (forceRefresh || !cachedPromise) {
    cachedPromise = fetch("/api/resume?check=1", { cache: "no-store" })
      .then((res) => res.json())
      .then(
        (data: {
          available?: boolean;
          urlPath?: string;
          expectedLocation?: string;
          filename?: string;
        }) => {
          const next: ResumeStatus = {
            checked: true,
            available: Boolean(data.available),
            urlPath: data.urlPath ?? PORTFOLIO_PROFILE.resume.urlPath,
            expectedLocation:
              data.expectedLocation ??
              `public/${PORTFOLIO_PROFILE.resume.publicPath}`,
            filename: data.filename ?? PORTFOLIO_PROFILE.resume.downloadFilename,
          };
          listeners.forEach((cb) => cb(next));
          return next;
        }
      )
      .catch(() => {
        const fallback: ResumeStatus = {
          ...DEFAULT_STATUS,
          checked: true,
          available: false,
        };
        listeners.forEach((cb) => cb(fallback));
        return fallback;
      });
  }
  return cachedPromise;
}

export function useResumeStatus(): ResumeStatus {
  const [status, setStatus] = useState<ResumeStatus>(DEFAULT_STATUS);

  useEffect(() => {
    let active = true;
    const listener = (next: ResumeStatus) => {
      if (active) setStatus(next);
    };
    listeners.add(listener);

    void fetchResumeStatus().then((resolved) => {
      if (active) setStatus(resolved);
    });

    const onFocus = () => {
      void fetchResumeStatus(true);
    };
    window.addEventListener("focus", onFocus);

    return () => {
      active = false;
      listeners.delete(listener);
      window.removeEventListener("focus", onFocus);
    };
  }, []);

  return status;
}

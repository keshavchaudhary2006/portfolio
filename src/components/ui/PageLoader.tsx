"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { useAdaptiveMotion } from "@/hooks/useAdaptiveMotion";

export function PageLoader() {
  const { prefersReducedMotion } = useAdaptiveMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 680);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0D0D0B] pointer-events-none"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="flex flex-col items-center gap-4"
          >
            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[#343329] bg-[#171713] font-mono text-base font-bold tracking-widest text-[#FFF8E7] shadow-[0_0_40px_rgba(255,212,59,0.22)]">
              {PORTFOLIO_PROFILE.monogram}
              <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#FFD43B] shadow-[0_0_12px_#FFD43B]" />
            </div>

            <div className="h-[2px] w-36 overflow-hidden rounded-full bg-[#343329]">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#FFD43B] via-[#FFC857] to-[#F5B82E]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

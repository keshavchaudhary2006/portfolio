"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { useAdaptiveMotion } from "@/hooks/useAdaptiveMotion";

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  suffix?: string;
  durationMs?: number;
}

export function AnimatedCounter({
  target,
  decimals = 0,
  suffix = "",
  durationMs = 1100,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const { prefersReducedMotion } = useAdaptiveMotion();
  const [display, setDisplay] = useState<string>(
    decimals > 0 ? (0).toFixed(decimals) : "0"
  );

  useEffect(() => {
    if (!inView || prefersReducedMotion) return;

    let frameId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setDisplay(
        decimals > 0
          ? current.toFixed(decimals)
          : Math.round(current).toString()
      );

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(decimals > 0 ? target.toFixed(decimals) : target.toString());
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, prefersReducedMotion, target, decimals, durationMs]);

  const renderedValue = prefersReducedMotion
    ? decimals > 0
      ? target.toFixed(decimals)
      : target.toString()
    : display;

  return (
    <span ref={ref} className="tabular-nums">
      {renderedValue}
      {suffix}
    </span>
  );
}

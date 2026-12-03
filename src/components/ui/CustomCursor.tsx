"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useAdaptiveMotion } from "@/hooks/useAdaptiveMotion";

export function CustomCursor() {
  const { isMobile, isFinePointer, prefersReducedMotion } = useAdaptiveMotion();
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Fast inner dot + subtle trailing outer ring
  const dotX = useSpring(cursorX, { stiffness: 750, damping: 35, mass: 0.25 });
  const dotY = useSpring(cursorY, { stiffness: 750, damping: 35, mass: 0.25 });

  const trailX = useSpring(cursorX, { stiffness: 240, damping: 28, mass: 0.55 });
  const trailY = useSpring(cursorY, { stiffness: 240, damping: 28, mass: 0.55 });

  useEffect(() => {
    if (isMobile || !isFinePointer || prefersReducedMotion) {
      return;
    }

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest("a, button, input, textarea, [role='button'], [role='switch']")
      );
      setHoveringInteractive(interactive);
    };

    const leave = () => setVisible(false);

    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
    };
  }, [isMobile, isFinePointer, prefersReducedMotion, cursorX, cursorY]);

  if (!visible || isMobile || !isFinePointer || prefersReducedMotion) {
    return null;
  }

  return (
    <>
      {/* Trailing halo ring */}
      <motion.div
        aria-hidden="true"
        style={{
          x: trailX,
          y: trailY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: hoveringInteractive ? 1.45 : 1,
          borderColor: hoveringInteractive
            ? "rgba(255, 212, 59, 0.72)"
            : "rgba(255, 200, 87, 0.45)",
        }}
        transition={{ duration: 0.18 }}
        className="pointer-events-none fixed left-0 top-0 z-[90] hidden md:block h-8 w-8 rounded-full border bg-[#FFD43B]/[0.06] shadow-[0_0_24px_rgba(255,212,59,0.22)]"
      />

      {/* Precision inner dot */}
      <motion.div
        aria-hidden="true"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: hoveringInteractive ? 0.6 : 1,
        }}
        className="pointer-events-none fixed left-0 top-0 z-[90] hidden md:block h-1.5 w-1.5 rounded-full bg-[#FFD43B] shadow-[0_0_10px_#FFD43B]"
      />
    </>
  );
}

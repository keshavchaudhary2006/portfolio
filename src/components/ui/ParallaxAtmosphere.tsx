"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useAdaptiveMotion } from "@/hooks/useAdaptiveMotion";

export function ParallaxAtmosphere() {
  const { isMobile, isFinePointer, prefersReducedMotion } = useAdaptiveMotion();
  const { scrollYProgress } = useScroll();

  const orb1Y = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const orb2Y = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const orb3Y = useTransform(scrollYProgress, [0, 1], [80, -140]);

  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.5 });

  const ambientGlow = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, rgba(255, 212, 59, 0.065), rgba(245, 184, 46, 0.03) 45%, transparent 75%)`;

  useEffect(() => {
    if (!isFinePointer || isMobile || prefersReducedMotion) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [isFinePointer, isMobile, prefersReducedMotion, mouseX, mouseY]);

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
    >
      {/* Scroll-driven parallax ambient depth orbs */}
      <motion.div
        style={{ y: orb1Y }}
        className="absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-[#FFD43B]/[0.055] blur-[150px] will-change-transform"
      />
      <motion.div
        style={{ y: orb2Y }}
        className="absolute top-1/3 -right-40 h-[30rem] w-[30rem] rounded-full bg-[#F5B82E]/[0.05] blur-[160px] will-change-transform"
      />
      {!isMobile && (
        <motion.div
          style={{ y: orb3Y }}
          className="absolute bottom-0 left-1/3 h-[26rem] w-[26rem] rounded-full bg-[#FFC857]/[0.045] blur-[150px] will-change-transform"
        />
      )}

      {/* Subtle desktop mouse-following ambient light */}
      {isFinePointer && !isMobile && (
        <motion.div
          style={{ background: ambientGlow }}
          className="absolute inset-0"
        />
      )}
    </div>
  );
}

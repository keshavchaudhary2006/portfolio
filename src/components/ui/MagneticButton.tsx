"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { useAdaptiveMotion } from "@/hooks/useAdaptiveMotion";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}

export function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const { isMobile, isFinePointer, prefersReducedMotion } = useAdaptiveMotion();

  const canMagnet = !disabled && !isMobile && isFinePointer && !prefersReducedMotion;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canMagnet || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    setPos({ x, y });
  };

  const reset = () => setPos({ x: 0, y: 0 });

  const baseClasses =
    variant === "primary"
      ? "relative inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#FFD43B] via-[#FFC857] to-[#F5B82E] px-6 py-3.5 text-sm font-semibold text-[#0D0D0B] shadow-[0_0_32px_rgba(255,212,59,0.28)] transition-shadow hover:shadow-[0_0_44px_rgba(255,212,59,0.45)]"
      : "relative inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#343329] bg-[#171713]/85 px-6 py-3.5 text-sm font-medium text-[#FFF8E7] backdrop-blur-md transition-colors hover:border-[#FFD43B]/60 hover:bg-[#171713] hover:text-[#FFD43B]";

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      animate={canMagnet ? { x: pos.x, y: pos.y } : { x: 0, y: 0 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 260, damping: 18, mass: 0.4 }}
      className="inline-block"
    >
      {href ? (
        <a href={href} className={`${baseClasses} ${className}`}>
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-busy={disabled || undefined}
          className={`${baseClasses} disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}

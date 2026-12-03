"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { useAdaptiveMotion } from "@/hooks/useAdaptiveMotion";
import { DownloadResumeButton } from "@/components/ui/DownloadResumeButton";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#about");
  const { prefersReducedMotion } = useAdaptiveMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = PORTFOLIO_PROFILE.navItems.map((item) =>
      item.href.replace("#", "")
    );
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-8 pt-3 sm:pt-4 pointer-events-none">
      <div className="mx-auto max-w-6xl pointer-events-auto">
        <nav
          aria-label="Primary Navigation"
          className={`relative flex items-center justify-between gap-2 rounded-2xl px-4 sm:px-6 py-2.5 sm:py-3 transition-all duration-300 ${
            scrolled || mobileOpen
              ? "glass-panel shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
              : "bg-transparent border border-transparent"
          }`}
        >
          {/* Brand Monogram */}
          <a
            href="#top"
            className="group flex shrink-0 items-center gap-3 focus:outline-none"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#343329] bg-[#171713] font-mono text-xs font-semibold tracking-wider text-[#FFF8E7] transition-colors group-hover:border-[#FFD43B]/60 group-hover:bg-[#FFD43B]/15">
              {PORTFOLIO_PROFILE.monogram}
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#FFD43B] shadow-[0_0_10px_#FFD43B]" />
            </span>
            <span className="hidden lg:flex flex-col">
              <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-semibold tracking-tight text-[#FFF8E7]">
                {PORTFOLIO_PROFILE.name}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#A9A69B]">
                IIIT Lucknow · CSB
              </span>
            </span>
          </a>

          {/* Desktop / Tablet Links with Animated Pill Indicator */}
          <div className="hidden md:flex items-center gap-1">
            {PORTFOLIO_PROFILE.navItems.map((item) => {
              const active = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveHref(item.href)}
                  className={`relative shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                    active ? "text-[#FFF8E7]" : "text-[#A9A69B] hover:text-[#FFF8E7]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 360, damping: 30 }
                      }
                      className="absolute inset-0 -z-10 rounded-lg border border-[#FFD43B]/35 bg-[#FFD43B]/10 shadow-[0_0_18px_rgba(255,212,59,0.14)]"
                    />
                  )}
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>

          {/* Desktop Download Resume CTA */}
          <DownloadResumeButton variant="nav" className="hidden md:inline-flex" />

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#343329] bg-[#171713] text-[#F7F4EA] hover:border-[#FFD43B]/50 hover:text-[#FFD43B] transition-colors"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>

          {/* Scroll Progress Indicator */}
          <motion.div
            style={{ scaleX: prefersReducedMotion ? scrollYProgress : scaleX }}
            className="absolute bottom-0 left-4 right-4 h-[1.5px] origin-left rounded-full bg-gradient-to-r from-[#FFD43B] via-[#FFC857] to-[#F5B82E] opacity-85"
          />
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-2 md:hidden glass-panel rounded-2xl p-4 space-y-2 shadow-[0_18px_50px_rgba(0,0,0,0.75)]"
            >
              <div className="grid grid-cols-2 gap-2">
                {PORTFOLIO_PROFILE.navItems.map((item) => {
                  const active = activeHref === item.href;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => {
                        setActiveHref(item.href);
                        setMobileOpen(false);
                      }}
                      className={`rounded-xl px-3.5 py-2.5 text-xs font-medium transition-colors border ${
                        active
                          ? "border-[#FFD43B]/45 bg-[#FFD43B]/12 text-[#FFF8E7]"
                          : "border-[#343329] bg-[#171713]/70 text-[#A9A69B] hover:text-[#FFF8E7]"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>
              <div className="pt-2 border-t border-[#343329]">
                <DownloadResumeButton variant="nav" className="w-full justify-center py-2.5" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

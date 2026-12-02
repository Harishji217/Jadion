"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { NAV_LINKS } from "@/data/jadion";
import { Magnetic } from "@/components/Magnetic";
import { useTheme } from "@/components/ThemeProvider";

interface LiquidNavbarProps {
  onStartProject: () => void;
}

export function LiquidNavbar({ onStartProject }: LiquidNavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      if (window.location.pathname.startsWith("/services")) {
        setActiveHref("/#services");
        return;
      }

      const heroEl = document.getElementById("top");
      const triggerY = window.innerHeight * 0.36;

      if (heroEl) {
        const heroRect = heroEl.getBoundingClientRect();
        if (heroRect.bottom > window.innerHeight * 0.55) {
          setActiveHref(null);
          return;
        }
      } else if (window.scrollY < 380) {
        setActiveHref(null);
        return;
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48
      ) {
        setActiveHref("/#contact");
        return;
      }

      let matched: string | null = null;
      for (const item of NAV_LINKS) {
        const selector = item.href.startsWith("/#")
          ? item.href.slice(1)
          : item.href;
        const el = document.querySelector(selector);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          matched = item.href;
        }
      }
      setActiveHref(matched);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isLight = theme === "light";

  return (
    <header className="pointer-events-none fixed left-0 right-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 sm:gap-3">
        {/* Symmetric left spacer on sm+ keeps the navigation bar mathematically dead-center */}
        <div aria-hidden="true" className="hidden shrink-0 sm:block sm:w-11" />

        {/* Floating Liquid Glass Menu Bar */}
        <div className="pointer-events-auto min-w-0 flex-1 lg:max-w-5xl">
          <motion.nav
            initial={{ y: -22, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Primary navigation"
            className={`relative flex items-center justify-between gap-2 rounded-full px-3 py-1.5 sm:px-5 sm:py-2.5 transition-all duration-300 ${
              scrolled ? "liquid-glass-strong" : "liquid-glass"
            }`}
          >
            {/* Specular top rim sheen */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent"
            />

            {/* Brand Wordmark */}
            <Link
              href="/#top"
              className="group flex shrink-0 items-center gap-2 rounded-full px-1 py-0.5"
            >
              <Image
                src={
                  isLight
                    ? "/brand/jadion-logo-dark.png"
                    : "/brand/jadion-logo-light.png"
                }
                alt="Jadion Agency"
                width={878}
                height={332}
                priority
                className="h-5 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-8"
              />
              <span
                className={`hidden whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider xl:inline-flex ${
                  isLight
                    ? "border-[#15171e]/15 bg-[#15171e]/[0.05] text-[#15171e]/70"
                    : "border-white/10 bg-white/[0.05] text-[#efebda]/65"
                }`}
              >
                jadion.net
              </span>
            </Link>

            {/* Desktop Links */}
            <ul className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((item) => {
                const isHighlighted =
                  hoveredHref === item.href ||
                  (!hoveredHref && activeHref === item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onMouseEnter={() => setHoveredHref(item.href)}
                      onMouseLeave={() => setHoveredHref(null)}
                      onClick={() => setActiveHref(item.href)}
                      className={`relative inline-flex flex-col items-center whitespace-nowrap px-3.5 py-1.5 text-[13px] font-medium tracking-wide transition-colors ${
                        isHighlighted
                          ? isLight
                            ? "text-[#15171e]"
                            : "text-white"
                          : isLight
                          ? "text-[#15171e]/75 hover:text-[#15171e]"
                          : "text-[#efebda]/80 hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isHighlighted && (
                        <motion.span
                          layoutId="nav-underline-stroke"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-[#f14c2f] via-[#ff7b61] to-[#f14c2f] shadow-[0_0_10px_rgba(241,76,47,0.85)]"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Right CTA + Mobile Toggle */}
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <Magnetic strength={0.22}>
                <button
                  type="button"
                  onClick={onStartProject}
                  className="liquid-glass-cta group inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-wide text-white transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] sm:gap-1.5 sm:px-5 sm:py-2 sm:text-[13px]"
                >
                  <span className="hidden sm:inline">Start a Project</span>
                  <span className="sm:hidden">Start</span>
                  <ArrowUpRight className="h-3 w-3 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-3.5 sm:w-3.5" />
                </button>
              </Magnetic>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border shadow-md transition sm:h-9 sm:w-9 lg:hidden ${
                  isLight
                    ? "border-[#15171e]/20 bg-white/85 text-[#15171e] hover:border-[#15171e]/40"
                    : "border-white/25 bg-[#161923] text-[#efebda] hover:border-white/40 hover:text-white"
                }`}
              >
                {mobileOpen ? (
                  <X className="h-4 w-4 stroke-[2.2]" />
                ) : (
                  <Menu className="h-4 w-4 stroke-[2.2]" />
                )}
              </button>
            </div>
          </motion.nav>

          {/* Opaque Frosted Glass Drawer for Tablet & Mobile (<1024px) */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -12, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.97 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className={`mt-2.5 rounded-3xl border p-3 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-2xl lg:hidden ${
                  isLight
                    ? "border-[#15171e]/15 bg-[#f5f2e9]/95"
                    : "border-white/20 bg-[#0c0e14]/95"
                }`}
              >
                <div className="flex flex-col gap-1">
                  {NAV_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => {
                        setActiveHref(item.href);
                        setMobileOpen(false);
                      }}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                        activeHref === item.href
                          ? isLight
                            ? "bg-[#15171e]/10 text-[#15171e]"
                            : "bg-white/12 text-white"
                          : isLight
                          ? "text-[#15171e]/85 hover:bg-[#15171e]/[0.06]"
                          : "text-[#efebda] hover:bg-white/[0.08] hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="h-2 w-2 rounded-full bg-[#f14c2f]" />
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Standalone Light/Dark Mode Toggle completely outside the menu bar */}
        <div className="pointer-events-auto shrink-0 self-center">
          <Magnetic strength={0.28}>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
              title={isLight ? "Switch to Dark Mode" : "Switch to Light Mode"}
              className={`liquid-glass-pill flex h-9 w-9 items-center justify-center rounded-full shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 sm:h-11 sm:w-11 ${
                isLight ? "text-[#15171e]" : "text-[#efebda]"
              }`}
            >
              {isLight ? (
                <Moon className="h-4 w-4 text-[#15171e]" />
              ) : (
                <Sun className="h-4 w-4 text-[#f14c2f]" />
              )}
            </button>
          </Magnetic>
        </div>
      </div>
    </header>
  );
}

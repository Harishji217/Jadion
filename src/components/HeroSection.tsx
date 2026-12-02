"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  Layers,
  Terminal,
} from "lucide-react";
import { HERO_FLOATING_BADGES, PROJECTS } from "@/data/jadion";
import { Magnetic, updateCursorGlow } from "@/components/Magnetic";
import { ScaledLivePreview } from "@/components/ScaledLivePreview";

interface HeroSectionProps {
  onStartProject: () => void;
}

export function HeroSection({ onStartProject }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const liveProjects = PROJECTS.filter((p) => p.hasLiveEmbed);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedUrl, setLoadedUrl] = useState<string | null>(null);

  const activeProject = liveProjects[activeIndex] ?? liveProjects[0];
  const isIframeLoading = loadedUrl !== activeProject.liveUrl;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoadedUrl(activeProject.liveUrl);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [activeProject.liveUrl]);

  // Smooth cursor parallax + ambient spotlight
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const smoothNormX = useSpring(normX, { stiffness: 120, damping: 22 });
  const smoothNormY = useSpring(normY, { stiffness: 120, damping: 22 });

  const spotX = useMotionValue(50);
  const spotY = useMotionValue(35);
  const smoothSpotX = useSpring(spotX, { stiffness: 140, damping: 26 });
  const smoothSpotY = useSpring(spotY, { stiffness: 140, damping: 26 });
  const spotlightBg = useMotionTemplate`radial-gradient(660px circle at ${smoothSpotX}% ${smoothSpotY}%, rgba(241, 76, 47, 0.16), rgba(56, 189, 248, 0.05) 45%, transparent 75%)`;

  const stageX = useTransform(smoothNormX, [-0.5, 0.5], [-6, 6]);
  const stageY = useTransform(smoothNormY, [-0.5, 0.5], [-5, 5]);

  const badge0X = useTransform(smoothNormX, [-0.5, 0.5], [-7, 7]);
  const badge1X = useTransform(smoothNormX, [-0.5, 0.5], [5, -5]);
  const badge2X = useTransform(smoothNormX, [-0.5, 0.5], [-5, 5]);
  const badgeTransforms = [
    { x: badge0X, y: stageY },
    { x: badge1X, y: stageY },
    { x: badge2X, y: stageY },
  ];

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    normX.set((e.clientX - rect.left) / rect.width - 0.5);
    normY.set((e.clientY - rect.top) / rect.height - 0.5);
    spotX.set(((e.clientX - rect.left) / rect.width) * 100);
    spotY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const handleMouseLeave = () => {
    normX.set(0);
    normY.set(0);
  };

  const badgeIcons = [Terminal, Layers, CheckCircle2];

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden pb-12 pt-24 sm:pb-16 sm:pt-32 lg:pb-20 lg:pt-36"
    >
      {/* Architect background grid + interactive cursor ambient spotlight */}
      <div
        aria-hidden="true"
        className="bg-architect-grid pointer-events-none absolute inset-0 opacity-65"
      />
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBg }}
        className="pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[420px] w-[420px] rounded-full bg-[#f14c2f]/12 blur-[120px]"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12">
        {/* Left Editorial Column (min-w-0 prevents mobile grid overflow) */}
        <div className="min-w-0 w-full lg:col-span-6">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="font-[family-name:var(--font-display)] text-[clamp(1.85rem,6.8vw,3.65rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#efebda]"
          >
            We Build Software &amp; Websites{" "}
            <span className="text-[#f14c2f]">Clients Can&apos;t Ignore.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28 }}
            className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#efebda]/72 sm:mt-5 sm:text-lg"
          >
            Jadion is a modern engineering &amp; product agency crafting custom{" "}
            <span className="font-medium text-[#efebda]">websites</span>,{" "}
            <span className="font-medium text-[#efebda]">web apps</span>,{" "}
            <span className="font-medium text-[#efebda]">mobile apps</span>, and{" "}
            <span className="font-medium text-[#efebda]">bespoke software</span>{" "}
            — engineered for speed, clarity, and conversion.
          </motion.p>

          {/* Magnetic Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.38 }}
            className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-3.5"
          >
            <Magnetic strength={0.28}>
              <button
                type="button"
                onClick={onStartProject}
                className="liquid-glass-cta group inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold text-white transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] sm:gap-2.5 sm:px-6 sm:py-3.5 sm:text-sm"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </Magnetic>

            <Magnetic strength={0.24}>
              <a
                href="#work"
                className="liquid-glass cursor-glow-surface group inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-medium text-[#efebda] transition-all duration-200 hover:border-white/30 hover:bg-white/[0.08] sm:px-6 sm:py-3.5 sm:text-sm"
                onMouseMove={updateCursorGlow}
              >
                <span>View Work</span>
                <ArrowRight className="h-4 w-4 text-[#f14c2f] transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </Magnetic>
          </motion.div>
        </div>

        {/* Right Interactive Live Website Stage + Separate Capability Badges Below (min-w-0 locks width cleanly inside mobile screen) */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-w-0 w-full lg:col-span-6"
        >
          <motion.div
            style={{ x: stageX, y: stageY }}
            onMouseMove={updateCursorGlow}
            className="cursor-glow-surface relative w-full overflow-hidden rounded-[24px] p-2.5 sm:rounded-[28px] sm:p-4"
          >
            {/* Keep backdrop-filter on a sibling surface rather than wrapping the iframe */}
            <div
              aria-hidden="true"
              className="liquid-glass-strong pointer-events-none absolute inset-0 rounded-[24px] sm:rounded-[28px]"
            />

            {/* Browser Top Chrome */}
            <div className="keep-dark relative z-10 flex items-center justify-between gap-2 rounded-t-2xl border-b border-white/10 bg-[#0b0d13] px-3 py-2 text-[#efebda] sm:px-3.5 sm:py-2.5">
              <div className="flex shrink-0 items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#ff5f57] sm:h-2.5 sm:w-2.5" />
                <span className="h-2 w-2 rounded-full bg-[#febc2e] sm:h-2.5 sm:w-2.5" />
                <span className="h-2 w-2 rounded-full bg-[#28c840] sm:h-2.5 sm:w-2.5" />
              </div>

              <div className="flex min-w-0 max-w-[160px] items-center gap-1.5 truncate rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 font-mono text-[10px] text-[#efebda]/85 sm:max-w-xs sm:px-3 sm:text-[11px]">
                <Globe2 className="h-3 w-3 shrink-0 text-[#f14c2f]" />
                <span className="truncate">{activeProject.domainLabel}</span>
              </div>

              <a
                href={activeProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#22c55e]/30 bg-[#22c55e]/10 px-2 py-1 font-mono text-[9px] font-medium uppercase tracking-wider text-[#4ade80] transition hover:bg-[#22c55e]/20 sm:gap-1.5 sm:px-2.5 sm:text-[10px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
                <span>Live</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>

            {/* Zoomed-out Desktop Viewport Preview with Clipped Scrollbars */}
            <div className="keep-dark relative z-10 h-[250px] w-full overflow-hidden rounded-b-2xl bg-[#07080b] sm:h-[385px]">
              {isIframeLoading && (
                <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] overflow-hidden bg-white/10">
                  <motion.div
                    initial={{ x: "-100%" }}
                    animate={{ x: "100%" }}
                    transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
                    className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#f14c2f] to-transparent"
                  />
                </div>
              )}

              <ScaledLivePreview
                src={activeProject.liveUrl}
                title={`${activeProject.title} live website`}
                virtualWidth={1060}
                loading="eager"
                onLoad={() => setLoadedUrl(activeProject.liveUrl)}
              />
            </div>

            {/* Project Quick Switcher Strip */}
            <div className="relative z-10 mt-2 pt-1 sm:mt-2.5">
              <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
                {liveProjects.map((proj, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`relative shrink-0 rounded-full px-2.5 py-1 text-[10px] font-medium transition-colors sm:px-3 sm:py-1.5 sm:text-[11px] ${
                        isActive
                          ? "text-white"
                          : "text-[#efebda]/60 hover:text-[#efebda]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-preview-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          className="liquid-glass-cta absolute inset-0 rounded-full"
                        />
                      )}
                      <span className="relative z-10">{proj.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Completely Separate Cursor-Reactive Capability Pills Row Below Browser Stage */}
          <div className="mt-3 grid grid-cols-1 gap-2 sm:mt-4 sm:grid-cols-3 sm:gap-2.5">
            {HERO_FLOATING_BADGES.map((badge, i) => {
              const Icon = badgeIcons[i] ?? Terminal;
              return (
                <motion.div
                  key={badge.id}
                  style={badgeTransforms[i]}
                  whileHover={{ y: -4, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  onMouseMove={updateCursorGlow}
                  className="liquid-glass-pill cursor-glow-surface flex items-center gap-2.5 rounded-2xl px-3 py-2 sm:px-3.5 sm:py-2.5"
                >
                  <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#f14c2f]/20 text-[#f14c2f]">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <div className="relative z-10 min-w-0">
                    <div className="truncate text-xs font-semibold text-white">
                      {badge.label}
                    </div>
                    <div className="truncate font-mono text-[10px] text-[#efebda]/65">
                      {badge.sub}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

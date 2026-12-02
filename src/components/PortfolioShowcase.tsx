"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Smartphone,
  Sparkles,
  Wifi,
  X,
} from "lucide-react";
import { PROJECTS, ProjectCategory, ProjectItem } from "@/data/jadion";
import { Magnetic, updateCursorGlow } from "@/components/Magnetic";
import { ScaledLivePreview } from "@/components/ScaledLivePreview";

interface PortfolioShowcaseProps {
  onStartProject: (topic?: string) => void;
}

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Website",
  "Web Apps",
  "Mobile Apps",
];

function MobileAppPreview({ project }: { project: ProjectItem }) {
  return (
    <div className="keep-dark relative flex h-[210px] items-center justify-center overflow-hidden rounded-b-xl bg-[#07090d] px-4 py-3 text-[#efebda] sm:h-[255px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(34,197,94,0.16),transparent_65%)]"
      />
      <div className="relative flex h-full w-[166px] flex-col justify-between rounded-[22px] border border-white/20 bg-[#0d1118] p-3 shadow-[0_18px_40px_rgba(0,0,0,0.8)] sm:w-[178px] sm:rounded-[24px] sm:p-3.5">
        <div className="mx-auto h-1 w-10 rounded-full bg-white/20" />
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#22c55e]/20 text-[#4ade80] sm:h-7 sm:w-7">
              <Smartphone className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#22c55e]/15 px-2 py-0.5 font-mono text-[9px] text-[#4ade80]">
              <Wifi className="h-2.5 w-2.5" />
              Kotlin
            </span>
          </div>
          <div>
            <div className="font-mono text-[8px] uppercase tracking-wider text-[#efebda]/55 sm:text-[9px]">
              Android Telemetry
            </div>
            <div className="font-[family-name:var(--font-display)] text-xs font-bold text-white sm:text-sm">
              {project.title}
            </div>
          </div>
          <div className="space-y-1">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#22c55e] to-[#4ade80]" />
            </div>
            <div className="flex justify-between font-mono text-[8px] text-[#efebda]/60 sm:text-[9px]">
              <span>Mobile + Wi-Fi</span>
              <span>Active</span>
            </div>
          </div>
        </div>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center justify-center gap-1 rounded-full bg-[#22c55e]/20 px-2.5 py-1 font-mono text-[9px] font-semibold text-[#4ade80] transition hover:bg-[#22c55e]/30 sm:py-1.5 sm:text-[10px]"
        >
          <span>View Repo</span>
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}

function ProjectMockScreen({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const inView = useInView(frameRef, { once: true, margin: "280px 0px" });
  const [shouldMount, setShouldMount] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  useEffect(() => {
    if (!project.hasLiveEmbed || !inView) return;
    const mountTimer = window.setTimeout(() => {
      setShouldMount(true);
    }, index * 220);
    return () => window.clearTimeout(mountTimer);
  }, [inView, index, project.hasLiveEmbed]);

  useEffect(() => {
    if (!shouldMount) return;
    const loadFallback = window.setTimeout(() => setIframeLoaded(true), 2200);
    return () => window.clearTimeout(loadFallback);
  }, [shouldMount]);

  return (
    <div
      ref={frameRef}
      className="keep-dark relative w-full overflow-hidden rounded-2xl border border-white/12 bg-[#0b0d13] text-[#efebda]"
    >
      {/* Top Browser Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-black/55 px-3 py-2 sm:px-3.5 sm:py-2.5">
        <div className="flex min-w-0 items-center gap-1.5">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#ff5f57]" />
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#febc2e]" />
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#28c840]" />
          <span className="ml-1.5 truncate font-mono text-[10px] text-[#efebda]/65 sm:ml-2">
            {project.domainLabel}
          </span>
        </div>

        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#22c55e]/15 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-[#4ade80] transition hover:bg-[#22c55e]/25"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
          {project.hasLiveEmbed ? "Live" : "GitHub"}
        </a>
      </div>

      {/* Zoomed-out Desktop Live Preview with Clipped Scrollbars */}
      {project.hasLiveEmbed ? (
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative h-[210px] w-full overflow-hidden rounded-b-xl bg-[#07080b] sm:h-[255px]"
        >
          {!iframeLoaded && (
            <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] overflow-hidden bg-white/10">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 1.05, repeat: Infinity, ease: "easeInOut" }}
                className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#f14c2f] to-transparent"
              />
            </div>
          )}

          {shouldMount ? (
            <ScaledLivePreview
              src={project.liveUrl}
              title={`${project.title} live preview`}
              virtualWidth={1060}
              onLoad={() => setIframeLoaded(true)}
            />
          ) : (
            <div className="flex h-full flex-col justify-between p-4">
              <div>
                <span
                  className="font-mono text-[10px] uppercase tracking-widest"
                  style={{ color: project.accentColor }}
                >
                  {project.slotLabel}
                </span>
                <h4 className="mt-2 font-[family-name:var(--font-display)] text-base font-bold text-white">
                  {project.mockHeadline}
                </h4>
              </div>
              <span className="font-mono text-[10px] text-[#efebda]/50">
                Preparing live preview...
              </span>
            </div>
          )}
        </div>
      ) : (
        <MobileAppPreview project={project} />
      )}
    </div>
  );
}

export function PortfolioShowcase({ onStartProject }: PortfolioShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="work" className="relative py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header + Single-Row Liquid Glass Filter Tabs */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#f14c2f]">
              Selected Work — Live Launches
            </div>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-[clamp(1.7rem,6.5vw,3rem)] font-bold leading-tight tracking-tight text-[#efebda]">
              Built to Ship.{" "}
              <span className="text-[#f14c2f]">Live in Production.</span>
            </h2>
            <p className="mt-2.5 max-w-xl text-sm text-[#efebda]/68 sm:mt-3 sm:text-base">
              Real websites, full-stack web apps, and native mobile builds
              running live in production today.
            </p>
          </div>

          {/* Single-row Liquid Glass Filter Bar (fits cleanly on mobile without wrapping) */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="liquid-glass no-scrollbar inline-flex max-w-full flex-nowrap items-center gap-1 self-start overflow-x-auto rounded-full p-1 sm:p-1.5"
          >
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors sm:px-4 sm:py-2 sm:text-[13px] ${
                    isSelected
                      ? "text-white"
                      : "text-[#efebda]/65 hover:text-[#efebda]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="portfolio-filter-glass"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="liquid-glass-cta absolute inset-0 rounded-full"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Concise Portfolio Grid (min-w-0 prevents right-edge mobile shift) */}
        <div
          className={`mt-8 grid gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2 ${
            filteredProjects.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, delay: idx * 0.04 }}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.985 }}
                onMouseMove={updateCursorGlow}
                onClick={() => setActiveProject(project)}
                className="cursor-glow-surface group relative flex min-w-0 w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[22px] p-3.5 transition-colors hover:border-white/25 sm:rounded-[26px] sm:p-4"
              >
                <div
                  aria-hidden="true"
                  className="liquid-glass-strong pointer-events-none absolute inset-0 rounded-[22px] sm:rounded-[26px]"
                />
                <div className="relative z-10 min-w-0">
                  <ProjectMockScreen project={project} index={idx} />

                  <div className="mt-4 px-0.5 sm:mt-5 sm:px-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <span
                          className="inline-block font-mono text-[10px] uppercase tracking-widest"
                          style={{ color: project.accentColor }}
                        >
                          {project.category}
                        </span>
                        <h3 className="mt-0.5 truncate font-[family-name:var(--font-display)] text-lg font-bold text-white transition-colors group-hover:text-[#f14c2f] sm:text-xl">
                          {project.title}
                        </h3>
                        <p className="mt-0.5 truncate font-mono text-[10px] text-[#efebda]/55 sm:text-[11px]">
                          {project.subtitle}
                        </p>
                      </div>

                      <Magnetic strength={0.28}>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`Open ${project.title} live website`}
                          className="liquid-glass-pill flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#efebda] transition hover:border-[#f14c2f] hover:bg-[#f14c2f] hover:text-white sm:h-9 sm:w-9"
                        >
                          <ExternalLink className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        </a>
                      </Magnetic>
                    </div>

                    <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-[#efebda]/70 sm:mt-3 sm:text-sm">
                      {project.solution}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-0.5 pt-3 sm:mt-5 sm:px-1 sm:pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] text-[#efebda]/75 sm:px-2.5 sm:py-1 sm:text-[11px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-medium text-white transition group-hover:bg-[#f14c2f]">
                    Details <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Liquid-Glass Case Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[100] flex items-end justify-center bg-black/75 p-0 backdrop-blur-md sm:items-center sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${activeProject.title} case study`}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="liquid-glass-strong keep-dark no-scrollbar relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl p-5 text-[#efebda] sm:rounded-3xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close case study"
                className="liquid-glass-pill absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-[#efebda] hover:text-white sm:right-5 sm:top-5"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#f14c2f]">
                <Sparkles className="h-3 w-3" />
                <span>{activeProject.slotLabel}</span>
              </div>

              <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
                {activeProject.title}
              </h3>
              <p className="mt-1 text-sm text-[#efebda]/65">{activeProject.subtitle}</p>

              {activeProject.hasLiveEmbed && (
                <div className="keep-dark mt-5 overflow-hidden rounded-2xl border border-white/15 bg-[#07080b] text-[#efebda]">
                  <div className="flex items-center justify-between border-b border-white/10 bg-black/50 px-3.5 py-2">
                    <span className="truncate font-mono text-[11px] text-[#efebda]/70">
                      {activeProject.domainLabel}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-[#4ade80]">
                      Live Preview
                    </span>
                  </div>
                  <div className="relative h-[260px] w-full overflow-hidden bg-[#07080b] sm:h-[380px]">
                    <ScaledLivePreview
                      src={activeProject.liveUrl}
                      title={`${activeProject.title} full live preview`}
                      virtualWidth={1120}
                      loading="eager"
                    />
                  </div>
                </div>
              )}

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#f14c2f]">
                    Challenge
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#efebda]/78 sm:text-sm">
                    {activeProject.problem}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#4ade80]">
                    Solution &amp; Architecture
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#efebda]/78 sm:text-sm">
                    {activeProject.solution}
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[#efebda]/60">
                  <Layers className="h-3.5 w-3.5 text-[#f14c2f]" />
                  <span>Key Deliverables</span>
                </div>
                <ul className="mt-3 space-y-2">
                  {activeProject.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-xs text-[#efebda]/85 sm:text-sm"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#f14c2f]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-cta inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold text-white sm:text-sm"
                >
                  <span>
                    {activeProject.hasLiveEmbed ? "Open Full Live Site" : "View Repository"}
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    const title = activeProject.title;
                    setActiveProject(null);
                    onStartProject(`Similar to ${title}`);
                  }}
                  className="liquid-glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-medium text-[#efebda] hover:bg-white/10 sm:text-sm"
                >
                  <span>Build Similar System</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

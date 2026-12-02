"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { Check, Compass, Layers, Rocket, Terminal } from "lucide-react";
import { PROCESS_STEPS, TESTIMONIALS } from "@/data/jadion";
import { updateCursorGlow } from "@/components/Magnetic";

export function ProcessAndImpact() {
  // Independent state for auto-rotating 3D Cube (left-to-right & right-to-left)
  const [cubeStep, setCubeStep] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [pausedUntil, setPausedUntil] = useState(0);
  const dragStartX = useRef<number | null>(null);

  // Scroll-only state for the right-hand Timeline
  const timelineRef = useRef<HTMLDivElement>(null);
  const [scrollTimelineStep, setScrollTimelineStep] = useState(0);

  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.72", "end 0.45"],
  });

  useMotionValueEvent(timelineProgress, "change", (latest) => {
    const idx = Math.min(
      PROCESS_STEPS.length - 1,
      Math.max(0, Math.floor(latest * PROCESS_STEPS.length))
    );
    if (idx !== scrollTimelineStep) {
      setScrollTimelineStep(idx);
    }
  });

  // Automatic ping-pong cube rotation: left-to-right (0 -> 3) then right-to-left (3 -> 0)
  useEffect(() => {
    const id = window.setInterval(() => {
      if (Date.now() < pausedUntil) return;
      setCubeStep((prev) => {
        if (prev >= PROCESS_STEPS.length - 1 && direction === 1) {
          setDirection(-1);
          return prev - 1;
        }
        if (prev <= 0 && direction === -1) {
          setDirection(1);
          return prev + 1;
        }
        return prev + direction;
      });
    }, 2400);
    return () => window.clearInterval(id);
  }, [direction, pausedUntil]);

  const selectCubeStep = (idx: number) => {
    setPausedUntil(Date.now() + 5000);
    if (idx > cubeStep) setDirection(1);
    else if (idx < cubeStep) setDirection(-1);
    setCubeStep(idx);
  };

  const handleCubePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
  };

  const handleCubePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    setPausedUntil(Date.now() + 5000);

    if (Math.abs(delta) > 24) {
      if (delta < 0) {
        setDirection(1);
        setCubeStep((prev) => (prev + 1) % PROCESS_STEPS.length);
      } else {
        setDirection(-1);
        setCubeStep(
          (prev) => (prev - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length
        );
      }
    } else {
      setCubeStep((prev) => {
        const next = prev + direction;
        if (next >= PROCESS_STEPS.length) {
          setDirection(-1);
          return prev - 1;
        }
        if (next < 0) {
          setDirection(1);
          return prev + 1;
        }
        return next;
      });
    }
  };

  const stepIcons = [Compass, Layers, Terminal, Rocket];
  const currentScrollStage = PROCESS_STEPS[scrollTimelineStep];
  const cubeRotateY = cubeStep * -90;

  return (
    <section id="process" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#f14c2f]">
            How We Ship
          </div>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#efebda] sm:text-5xl">
            From Idea to Production,{" "}
            <span className="text-[#f14c2f]">Zero Friction.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#efebda]/68 sm:text-base">
            Our 4-phase engineering cube rotates automatically through every
            delivery milestone while the timeline below tracks your scroll.
          </p>
        </div>

        {/* 3D Auto-Rotating Process Cube + Scroll-Driven Stage Timeline */}
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
          {/* Left: Interactive Auto-Moving 3D Liquid Glass Process Cube */}
          <div className="flex flex-col items-center lg:col-span-5">
            <div
              onPointerDown={handleCubePointerDown}
              onPointerUp={handleCubePointerUp}
              className="relative flex h-64 w-64 cursor-grab select-none items-center justify-center active:cursor-grabbing sm:h-72 sm:w-72"
              style={{ perspective: "1000px" }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-full bg-[#f14c2f]/20 blur-3xl"
              />

              <motion.div
                animate={{
                  rotateY: cubeRotateY,
                  rotateX: -7,
                  y: [0, -6, 0],
                }}
                transition={{
                  rotateY: { type: "spring", stiffness: 95, damping: 16 },
                  rotateX: { duration: 0.4 },
                  y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                }}
                style={{ transformStyle: "preserve-3d" }}
                className="relative h-52 w-52 sm:h-56 sm:w-56"
              >
                {PROCESS_STEPS.map((item, idx) => {
                  const Icon = stepIcons[idx];
                  const faceAngle = idx * 90;
                  const translateZ = 112;

                  return (
                    <div
                      key={item.step}
                      style={{
                        transform: `rotateY(${faceAngle}deg) translateZ(${translateZ}px)`,
                        backfaceVisibility: "hidden",
                      }}
                      className="liquid-glass-strong absolute inset-0 flex flex-col justify-between rounded-3xl p-5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold text-[#f14c2f]">
                          STAGE {item.step}
                        </span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#f14c2f]/20 text-[#f14c2f]">
                          <Icon className="h-4 w-4" />
                        </span>
                      </div>

                      <div>
                        <div className="font-[family-name:var(--font-impact)] text-3xl font-extrabold uppercase tracking-wide text-white">
                          {item.shortTitle}
                        </div>
                      </div>

                      <div className="space-y-1 border-t border-white/10 pt-2.5">
                        {item.outputs.slice(0, 2).map((out) => (
                          <div
                            key={out}
                            className="flex items-center gap-1.5 text-[11px] text-[#efebda]/80"
                          >
                            <span className="h-1 w-1 rounded-full bg-[#f14c2f]" />
                            <span className="truncate">{out}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </div>

            {/* Cube Face Selector Pills */}
            <div className="liquid-glass mt-6 inline-flex items-center gap-1 rounded-full p-1">
              {PROCESS_STEPS.map((item, idx) => {
                const isSelected = idx === cubeStep;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => selectCubeStep(idx)}
                    className={`relative rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                      isSelected ? "text-white" : "text-[#efebda]/60 hover:text-white"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="process-cube-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 z-0 rounded-full bg-[#f14c2f] shadow-[0_6px_20px_rgba(241,76,47,0.45)]"
                      />
                    )}
                    <span className="relative z-10 font-bold">{item.step}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Scroll-Driven Only Timeline Rail & Stepper Cards */}
          <div ref={timelineRef} className="relative space-y-4 lg:col-span-7">
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-6 top-6 w-[2px] bg-white/10"
            />
            <motion.div
              aria-hidden="true"
              style={{ scaleY: timelineProgress, transformOrigin: "top" }}
              className="absolute bottom-6 left-6 top-6 w-[2px] bg-gradient-to-b from-[#f14c2f] to-[#ff7b61]"
            />

            {PROCESS_STEPS.map((item, idx) => {
              const isActive = idx === scrollTimelineStep;
              const isReached = idx <= scrollTimelineStep;
              return (
                <div
                  key={item.step}
                  onMouseMove={updateCursorGlow}
                  className={`cursor-glow-surface relative flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-300 sm:p-5 ${
                    isActive
                      ? "liquid-glass-strong border-[#f14c2f]/50 shadow-[0_0_32px_rgba(241,76,47,0.16)]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.05]"
                  }`}
                >
                  <div
                    className={`relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isActive
                        ? "border-[#f14c2f] bg-[#f14c2f] text-white shadow-[0_0_12px_rgba(241,76,47,0.9)]"
                        : isReached
                        ? "border-[#f14c2f] bg-[#f14c2f]/20 text-[#f14c2f]"
                        : "border-white/25 bg-[#07080b]"
                    }`}
                  >
                    {isReached ? <Check className="h-3 w-3" /> : null}
                  </div>

                  <div className="relative z-10 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-white sm:text-lg">
                        <span className="mr-2 font-mono text-xs text-[#f14c2f]">
                          {item.step}.
                        </span>
                        {item.title}
                      </h3>
                    </div>

                    <p className="mt-1.5 text-xs leading-relaxed text-[#efebda]/70 sm:text-sm">
                      {item.summary}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.outputs.map((out) => (
                        <span
                          key={out}
                          className={`rounded-full border px-2.5 py-1 font-mono text-[10px] transition-colors ${
                            isActive
                              ? "border-[#f14c2f]/40 bg-[#f14c2f]/12 text-[#ffaa99]"
                              : "border-white/10 bg-white/[0.03] text-[#efebda]/60"
                          }`}
                        >
                          {out}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Step Quick Summary on Mobile */}
        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-center text-xs text-[#efebda]/60 sm:hidden">
          Current stage:{" "}
          <span className="font-semibold text-white">{currentScrollStage.title}</span>
        </div>
      </div>

      {/* Bold Impact Kinetic Ticker Bar */}
      <div className="mt-20 border-y border-[#f14c2f]/35 bg-[#f14c2f] py-5 text-[#07080b] shadow-[0_0_60px_rgba(241,76,47,0.22)]">
        <div className="overflow-hidden">
          <div className="animate-marquee-fast items-center gap-8">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="flex items-center gap-8 whitespace-nowrap font-[family-name:var(--font-impact)] text-2xl font-extrabold uppercase tracking-wider sm:text-4xl"
              >
                <span>We Get the Job Done — From Idea to Production</span>
                <span className="inline-block h-2.5 w-2.5 rotate-45 bg-[#07080b]" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Client Testimonials Strip — Keeps moving continuously even when hovered */}
      <div className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col items-center text-center">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#f14c2f]">
            Client Proof
          </span>
          <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[#efebda] sm:text-3xl">
            What Founders &amp; Clients Say
          </h3>
        </div>

        <div className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="theme-fade-left pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#07080b] to-transparent sm:w-24"
          />
          <div
            aria-hidden="true"
            className="theme-fade-right pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#07080b] to-transparent sm:w-24"
          />

          <div className="animate-marquee-reverse gap-4 py-2">
            {[...TESTIMONIALS, ...TESTIMONIALS].map((item, idx) => (
              <div
                key={`${item.author}-${idx}`}
                onMouseMove={updateCursorGlow}
                className="liquid-glass cursor-glow-surface w-[300px] shrink-0 rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-1 sm:w-[340px]"
              >
                <p className="relative z-10 text-sm leading-relaxed text-[#efebda]/85">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="relative z-10 mt-4 flex items-center gap-3 border-t border-white/10 pt-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f14c2f]/20 font-[family-name:var(--font-display)] text-xs font-bold text-[#f14c2f]">
                    {item.author.charAt(0)}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white">
                      {item.author}
                    </div>
                    <div className="font-mono text-[10px] text-[#efebda]/55">
                      {item.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

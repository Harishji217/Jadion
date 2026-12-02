"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Cpu,
  Globe,
  Smartphone,
} from "lucide-react";
import { CAPABILITY_PILLS, SERVICES_STACK, ServiceItem } from "@/data/jadion";
import { Magnetic, updateCursorGlow } from "@/components/Magnetic";

interface ServicesStackProps {
  onStartProject: (serviceTitle?: string) => void;
}

function ServiceCardVisual({ service }: { service: ServiceItem }) {
  const Icon =
    service.visualType === "webapp"
      ? Globe
      : service.visualType === "mobile"
      ? Smartphone
      : service.visualType === "software"
      ? Cpu
      : Code2;

  return (
    <div
      onMouseMove={updateCursorGlow}
      className="liquid-glass cursor-glow-surface relative flex h-full min-h-[132px] flex-col justify-between overflow-hidden rounded-2xl p-3.5 sm:min-h-[190px] sm:p-5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-40 blur-2xl sm:h-36 sm:w-36"
        style={{ backgroundColor: service.accent }}
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/20 bg-white/[0.08] sm:h-10 sm:w-10"
          style={{ color: service.accent }}
        >
          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
        </span>

        <span
          className="rounded-full border px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider sm:py-1 sm:text-[10px]"
          style={{
            borderColor: `${service.accent}55`,
            backgroundColor: `${service.accent}18`,
            color: service.accent,
          }}
        >
          {service.highlightBadge}
        </span>
      </div>

      {/* Live architectural mini-telemetry */}
      <div className="relative z-10 mt-3 space-y-2 sm:mt-6 sm:space-y-2.5">
        <div className="flex items-center justify-between font-mono text-[10px] text-[#efebda]/65 sm:text-[11px]">
          <span>Architecture Stack</span>
          <span className="text-[#efebda]/90">Production Ready</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {service.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-white/15 bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-[#efebda]/90 transition-colors hover:border-white/35 hover:text-white sm:px-2.5 sm:py-1 sm:text-[11px]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function StackedServiceCard({
  service,
  index,
  total,
  stackProgress,
  onStartProject,
}: {
  service: ServiceItem;
  index: number;
  total: number;
  stackProgress: MotionValue<number>;
  onStartProject: (serviceTitle?: string) => void;
}) {
  const isLast = index === total - 1;
  const fadeStart = Math.min(0.95, (index + 0.35) / total);
  const fadeEnd = Math.min(1, (index + 1) / total);

  const scale = useTransform(
    stackProgress,
    [fadeStart, fadeEnd],
    [1, isLast ? 1 : 0.96]
  );

  return (
    <div
      style={{
        top: `${80 + index * 12}px`,
        zIndex: 10 + index,
      }}
      className="sticky"
    >
      <motion.div
        style={{ scale, willChange: "transform" }}
        onMouseMove={updateCursorGlow}
        className="liquid-glass-stack cursor-glow-surface group relative overflow-hidden rounded-[24px] p-4 sm:rounded-[28px] sm:p-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full opacity-20 blur-3xl sm:h-56 sm:w-56"
          style={{ backgroundColor: service.accent }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.11] via-transparent to-white/[0.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px]"
          style={{
            background: `linear-gradient(90deg, transparent, ${service.accent}, transparent)`,
          }}
        />

        <div
          className="relative z-10 grid gap-4 sm:gap-6 lg:grid-cols-12 lg:items-center lg:gap-8"
        >
          <div className="min-w-0 lg:col-span-7">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <span
                className="font-mono text-xs font-semibold tracking-widest"
                style={{ color: service.accent }}
              >
                /{service.number}
              </span>
              <span className="h-[1px] w-6 bg-white/20 sm:w-8" />
              <h3 className="font-[family-name:var(--font-impact)] text-xl font-bold uppercase tracking-wide text-white sm:text-3xl">
                {service.title}
              </h3>
            </div>

            <p className="mt-2 font-[family-name:var(--font-display)] text-base font-semibold text-[#efebda] sm:mt-3 sm:text-xl">
              {service.headline}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#efebda]/75 sm:mt-2.5 sm:text-[15px]">
              {service.description}
            </p>

            <ul className="mt-3.5 grid gap-1.5 sm:mt-5 sm:grid-cols-2 sm:gap-2">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-[11px] text-[#efebda]/88 sm:text-[13px]"
                >
                  <Check
                    className="mt-0.5 h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5"
                    style={{ color: service.accent }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-6">
              <Magnetic strength={0.22}>
                <button
                  type="button"
                  onClick={() => onStartProject(service.title)}
                  className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-semibold text-white transition hover:border-[#f14c2f]/60 hover:bg-[#f14c2f]/25 sm:px-4 sm:py-2 sm:text-xs"
                >
                  <span>Request {service.title.toLowerCase()}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </Magnetic>

              <Link
                href={`/services/${service.slug}`}
                className="inline-flex items-center gap-1 rounded-full border border-white/12 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#efebda]/75 transition hover:border-[#f14c2f]/50 hover:text-white sm:px-3.5 sm:py-2 sm:text-[11px]"
              >
                <span>Explore</span>
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <ServiceCardVisual service={service} />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function ServicesStack({ onStartProject }: ServicesStackProps) {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  return (
    <section id="services" className="relative py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-5 border-b border-white/10 pb-8 sm:gap-8 sm:pb-12 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#f14c2f]">
              Services &amp; Expertise
            </div>
            <h2 className="mt-2.5 font-[family-name:var(--font-impact)] text-[clamp(1.9rem,7.5vw,3.75rem)] font-extrabold uppercase leading-[0.95] tracking-tight text-[#efebda] sm:mt-3">
              Driven by Craft. <br />
              <span className="text-[#f14c2f]">Engineered for Growth.</span>
            </h2>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#efebda]/72 sm:text-base">
              We combine sharp UI/UX motion, full-stack web &amp; mobile engineering,
              and custom software systems under one roof — so ambitious businesses
              launch faster without bloated agency layers.
            </p>
          </div>
        </div>

        {/* Cursor-Reactive Capability Pills */}
        <div className="mt-6 flex flex-wrap justify-start gap-2 sm:mt-8 sm:gap-2.5">
          {CAPABILITY_PILLS.map((cap, idx) => (
            <Magnetic key={cap} strength={0.2}>
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                whileHover={{ y: -3, scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                onMouseMove={updateCursorGlow}
                className="liquid-glass-pill cursor-glow-surface inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium text-[#efebda] sm:gap-2 sm:px-4 sm:py-2 sm:text-[13px]"
              >
                <span className="relative z-10 h-1.5 w-1.5 rounded-full bg-[#f14c2f]" />
                <span className="relative z-10">{cap}</span>
              </motion.span>
            </Magnetic>
          ))}
        </div>

        {/* Sticky Stacking Liquid Glass Cards on ALL screens (Mobile + Desktop) */}
        <div ref={stackRef} className="relative mt-10 space-y-5 pb-4 sm:mt-14 sm:space-y-12">
          {SERVICES_STACK.map((service, index) => (
            <StackedServiceCard
              key={service.id}
              service={service}
              index={index}
              total={SERVICES_STACK.length}
              stackProgress={scrollYProgress}
              onStartProject={onStartProject}
            />
          ))}
        </div>

        {/* Concise Single-Line Split Contact Pill */}
        <div className="mt-10 flex justify-center sm:mt-14">
          <Magnetic strength={0.26}>
            <button
              type="button"
              onClick={() => onStartProject("Custom Project")}
              className="group relative inline-flex max-w-full items-center overflow-hidden rounded-full border border-[#f14c2f]/45 bg-[#f14c2f]/15 p-1 transition-all duration-300 hover:border-[#f14c2f] hover:shadow-[0_0_36px_rgba(241,76,47,0.38)] sm:p-1.5"
            >
              <span className="relative z-10 shrink-0 whitespace-nowrap rounded-full bg-[#efebda] px-3.5 py-2 font-[family-name:var(--font-impact)] text-xs font-bold uppercase tracking-wider text-[#07080b] transition-all duration-300 group-hover:bg-[#f14c2f] group-hover:text-white sm:px-5 sm:py-2.5 sm:text-sm">
                Contact Us
              </span>
              <span className="truncate px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#efebda] transition-colors group-hover:text-white sm:px-5 sm:py-2 sm:text-[11px] sm:tracking-widest">
                Let&apos;s Build Together →
              </span>
            </button>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}

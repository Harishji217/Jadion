"use client";

import { useRef } from "react";
import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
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
      className="liquid-glass cursor-glow-surface relative flex h-full min-h-[190px] flex-col justify-between overflow-hidden rounded-2xl p-5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full opacity-40 blur-2xl"
        style={{ backgroundColor: service.accent }}
      />

      <div className="relative z-10 flex items-center justify-between">
        <span
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/[0.08]"
          style={{ color: service.accent }}
        >
          <Icon className="h-5 w-5" />
        </span>

        <span
          className="rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider"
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
      <div className="relative z-10 mt-6 space-y-2.5">
        <div className="flex items-center justify-between font-mono text-[11px] text-[#efebda]/65">
          <span>Architecture Stack</span>
          <span className="text-[#efebda]/90">Production Ready</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {service.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-white/15 bg-white/[0.06] px-2.5 py-1 font-mono text-[11px] text-[#efebda]/90 transition-colors hover:border-white/35 hover:text-white"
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
  const fadeStart = index / total;
  const fadeEnd = Math.min(1, (index + 0.72) / total);

  const scale = useTransform(
    stackProgress,
    [fadeStart, fadeEnd],
    [1, isLast ? 1 : 0.94]
  );
  const contentOpacity = useTransform(
    stackProgress,
    [fadeStart, fadeEnd],
    [1, isLast ? 1 : 0]
  );

  return (
    <div
      style={{
        top: `${92 + index * 22}px`,
        zIndex: 10 + index,
      }}
      className="md:sticky"
    >
      <motion.div
        style={{ scale, willChange: "transform" }}
        onMouseMove={updateCursorGlow}
        className="liquid-glass-stack cursor-glow-surface group relative overflow-hidden rounded-[28px] p-5 sm:p-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full opacity-20 blur-3xl"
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

        <motion.div
          style={{ opacity: contentOpacity, willChange: "opacity" }}
          className="relative z-10 grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-8"
        >
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span
                className="font-mono text-xs font-semibold tracking-widest"
                style={{ color: service.accent }}
              >
                /{service.number}
              </span>
              <span className="h-[1px] w-8 bg-white/20" />
              <h3 className="font-[family-name:var(--font-impact)] text-2xl font-bold uppercase tracking-wide text-white sm:text-3xl">
                {service.title}
              </h3>
            </div>

            <p className="mt-3 font-[family-name:var(--font-display)] text-lg font-semibold text-[#efebda] sm:text-xl">
              {service.headline}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#efebda]/75 sm:text-[15px]">
              {service.description}
            </p>

            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs text-[#efebda]/88 sm:text-[13px]"
                >
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0"
                    style={{ color: service.accent }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <Magnetic strength={0.22}>
                <button
                  type="button"
                  onClick={() => onStartProject(service.title)}
                  className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white transition hover:border-[#f14c2f]/60 hover:bg-[#f14c2f]/25"
                >
                  <span>Request {service.title.toLowerCase()}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </Magnetic>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ServiceCardVisual service={service} />
          </div>
        </motion.div>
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
    <section id="services" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 border-b border-white/10 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#f14c2f]">
              Services &amp; Expertise
            </div>
            <h2 className="mt-3 font-[family-name:var(--font-impact)] text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-[#efebda] sm:text-6xl">
              Driven by Craft. <br />
              <span className="text-[#f14c2f]">Engineered for Growth.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#efebda]/72 sm:text-base">
              We combine sharp UI/UX motion, full-stack web &amp; mobile engineering,
              and custom software systems under one roof — so ambitious businesses
              launch faster without bloated agency layers.
            </p>
          </div>
        </div>

        {/* Cursor-Reactive Capability Pills */}
        <div className="mt-8 flex flex-wrap justify-center gap-2.5 sm:justify-start">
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
                className="liquid-glass-pill cursor-glow-surface inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#efebda] sm:text-[13px]"
              >
                <span className="relative z-10 h-1.5 w-1.5 rounded-full bg-[#f14c2f]" />
                <span className="relative z-10">{cap}</span>
              </motion.span>
            </Magnetic>
          ))}
        </div>

        {/* Sticky Stacking Liquid Glass Cards (4 Ordered Stacks) */}
        <div ref={stackRef} className="relative mt-14 space-y-6 md:space-y-12">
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

        {/* Magnetic Morphing Split Contact Pill Button */}
        <div className="mt-14 flex justify-center">
          <Magnetic strength={0.26}>
            <button
              type="button"
              onClick={() => onStartProject("Custom Project")}
              className="group relative inline-flex items-center overflow-hidden rounded-full border border-[#f14c2f]/45 bg-[#f14c2f]/15 p-1.5 transition-all duration-300 hover:border-[#f14c2f] hover:shadow-[0_0_36px_rgba(241,76,47,0.38)]"
            >
              <span className="relative z-10 rounded-full bg-[#efebda] px-5 py-2.5 font-[family-name:var(--font-impact)] text-sm font-bold uppercase tracking-wider text-[#07080b] transition-all duration-300 group-hover:bg-[#f14c2f] group-hover:text-white">
                Contact Us
              </span>
              <span className="px-5 py-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#efebda] transition-colors group-hover:text-white">
                Let&apos;s Build Something Together →
              </span>
            </button>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}

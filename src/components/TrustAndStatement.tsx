"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import { Sparkles } from "lucide-react";
import { PartnerLogo, TRUST_PARTNERS } from "@/data/jadion";
import { updateCursorGlow } from "@/components/Magnetic";

const STATEMENT_TEXT =
  "Jadion partners with ambitious founders and growing brands to ship software with speed and precision. From full-stack web platforms and mobile apps to conversion-driven websites — we turn complex ideas into products people love using.";

const OFFICIAL_IMAGE_LOGOS: Partial<Record<PartnerLogo["kind"], string>> = {
  growthschool: "/partners/growthschool.png",
  unacademy: "/partners/unacademy.png",
  vedantu: "/partners/vedantu.png",
  physicswallah: "/partners/physicswallah.png",
  "100xengineers": "/partners/100xengineers.png",
  jadionamz: "/brand/jadion-icon.png",
};

function PartnerGlyph({
  partner,
  compact = false,
}: {
  partner: PartnerLogo;
  compact?: boolean;
}) {
  const officialSrc = OFFICIAL_IMAGE_LOGOS[partner.kind];
  const sizeClass = compact ? "h-7 w-7 sm:h-8 sm:w-8" : "h-8 w-8";

  if (officialSrc) {
    return (
      <span
        className={`flex ${sizeClass} shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1 shadow-sm`}
      >
        <Image
          src={officialSrc}
          alt={partner.name}
          width={32}
          height={32}
          className="h-full w-full object-contain"
        />
      </span>
    );
  }

  return (
    <span
      className={`flex ${sizeClass} shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#0e1118] font-[family-name:var(--font-display)] text-[10px] font-extrabold shadow-inner sm:text-[11px]`}
      style={{ color: partner.accent }}
    >
      {partner.kind === "resumerewire" && "RR"}
      {partner.kind === "tanuj" && "TE"}
      {partner.kind === "grantly" && "G"}
      {partner.kind === "munchable" && "M"}
    </span>
  );
}

function PartnerLogoMark({ partner }: { partner: PartnerLogo }) {
  return (
    <div className="group flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 transition-all duration-300 hover:border-white/25 hover:bg-white/[0.09] sm:gap-2.5 sm:px-4 sm:py-2">
      <PartnerGlyph partner={partner} compact />
      <span className="font-[family-name:var(--font-display)] text-xs font-bold tracking-wide text-[#efebda]/85 transition-colors group-hover:text-white sm:text-sm">
        {partner.name}
      </span>
    </div>
  );
}

// Parabolic arch items moving continuously along a downward-opening parabola on both mobile & desktop
const PARABOLA_ITEMS = [
  TRUST_PARTNERS[0], // GrowthSchool
  TRUST_PARTNERS[1], // Unacademy
  TRUST_PARTNERS[2], // Vedantu
  TRUST_PARTNERS[3], // PhysicsWallah
  TRUST_PARTNERS[4], // 100xEngineers
  TRUST_PARTNERS[7], // Tanuj Edits
  TRUST_PARTNERS[8], // ResumeRewire
  TRUST_PARTNERS[9], // AMZ Jadion
];

function MovingParabolaTrack() {
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let startTime: number | null = null;
    const cycleDurationMs = 18000;

    const updatePositions = (progress: number) => {
      const container = trackRef.current;
      if (!container) return;
      const width = container.clientWidth;
      if (!width) return;

      const isMobile = width < 540;
      const count = PARABOLA_ITEMS.length;
      const nodeSize = isMobile ? 44 : 56;
      const travelSpan = Math.max(100, width - nodeSize);
      const archDepth = isMobile ? 44 : 74;

      for (let i = 0; i < count; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;

        const t = (progress + i / count) % 1;
        const u = t * 2 - 1;
        const x = t * travelSpan;
        const y = archDepth * (u * u);
        const edgeFade = Math.sin(t * Math.PI);
        const scale = (isMobile ? 0.78 : 0.8) + 0.24 * edgeFade;

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = Math.min(1, edgeFade * 1.45).toFixed(3);
      }
    };

    if (reduceMotion) {
      updatePositions(0);
      return;
    }

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const progress = (elapsed % cycleDurationMs) / cycleDurationMs;
      updatePositions(progress);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      ref={trackRef}
      className="relative mx-auto h-[98px] w-full max-w-4xl overflow-hidden sm:h-[138px]"
    >
      {PARABOLA_ITEMS.map((partner, idx) => (
        <div
          key={partner.name}
          ref={(el) => {
            itemRefs.current[idx] = el;
          }}
          title={partner.name}
          style={{ willChange: "transform, opacity" }}
          className="liquid-glass-pill absolute left-0 top-1 flex h-11 w-11 items-center justify-center rounded-full shadow-[0_12px_26px_rgba(0,0,0,0.4)] transition-shadow hover:border-[#f14c2f]/60 hover:shadow-[0_0_24px_rgba(241,76,47,0.35)] sm:h-14 sm:w-14"
        >
          <PartnerGlyph partner={partner} compact />
        </div>
      ))}
    </div>
  );
}

function WordSpan({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  const isAccent =
    word.toLowerCase().includes("jadion") ||
    word.toLowerCase().includes("precision") ||
    word.toLowerCase().includes("conversion-driven") ||
    word.toLowerCase().includes("products");

  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block mr-[0.26em] transition-colors ${
        isAccent ? "text-[#f14c2f]" : "text-[#efebda]"
      }`}
    >
      {word}
    </motion.span>
  );
}

export function TrustAndStatement() {
  const containerRef = useRef<HTMLDivElement>(null);
  const words = STATEMENT_TEXT.split(" ");

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.86", "end 0.42"],
  });

  return (
    <section id="about" className="relative py-12 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Continuously Moving Downward Parabolic Arch of Platform Logos */}
        <MovingParabolaTrack />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mt-1 text-center"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#efebda]/60 sm:text-xs sm:tracking-[0.22em]">
            Built for learners like those on:
          </p>
          <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-[#efebda]/65 sm:text-sm">
            Designed around how students actually study, practice, and stay consistent across major learning platforms.
          </p>
        </motion.div>

        {/* Shorter, Curvier Liquid Glass Logo Bar */}
        <div
          onMouseMove={updateCursorGlow}
          className="liquid-glass cursor-glow-surface relative mx-auto mt-4 max-w-3xl overflow-hidden rounded-[32px] py-3 sm:mt-5 sm:rounded-[36px] sm:py-3.5"
        >
          <div
            aria-hidden="true"
            className="theme-fade-left pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#07080b] to-transparent sm:w-20"
          />
          <div
            aria-hidden="true"
            className="theme-fade-right pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#07080b] to-transparent sm:w-20"
          />

          <div className="animate-marquee items-center gap-3 px-4 sm:gap-3.5 sm:px-6">
            {[...TRUST_PARTNERS, ...TRUST_PARTNERS].map((partner, idx) => (
              <PartnerLogoMark key={`${partner.name}-${idx}`} partner={partner} />
            ))}
          </div>
        </div>

        <p className="mt-3 text-center font-mono text-[10px] tracking-[0.04em] text-[#efebda]/45 sm:text-[11px]">
          Not affiliated with or endorsed by these platforms.
        </p>
      </div>

      {/* Scroll-Driven Narrative Statement */}
      <div
        ref={containerRef}
        className="mx-auto mt-14 max-w-4xl px-4 text-center sm:mt-24 sm:px-6"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="liquid-glass-pill mb-6 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 sm:mb-8 sm:px-4"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#f14c2f]/25 text-[#f14c2f]">
            <Sparkles className="h-3 w-3" />
          </span>
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.15em] text-[#efebda] sm:text-[11px]">
            Our Engineering Philosophy
          </span>
        </motion.div>

        <h2 className="font-[family-name:var(--font-display)] text-xl font-medium leading-[1.34] tracking-[-0.02em] sm:text-4xl lg:text-[2.65rem]">
          {words.map((word, idx) => {
            const start = idx / words.length;
            const end = Math.min(1, start + 1 / words.length + 0.08);
            return (
              <WordSpan
                key={`${word}-${idx}`}
                word={word}
                progress={scrollYProgress}
                range={[start, end]}
              />
            );
          })}
        </h2>
      </div>
    </section>
  );
}

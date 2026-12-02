"use client";

import { TESTIMONIALS } from "@/data/jadion";
import { updateCursorGlow } from "@/components/Magnetic";

export function ProcessAndImpact() {
  return (
    <section id="impact" className="relative py-8 sm:py-14">
      {/* Bold Impact Kinetic Ticker Bar */}
      <div className="border-y border-[#f14c2f]/35 bg-[#f14c2f] py-4 text-[#07080b] shadow-[0_0_60px_rgba(241,76,47,0.22)] sm:py-5">
        <div className="overflow-hidden">
          <div className="animate-marquee-fast items-center gap-6 sm:gap-8">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="flex items-center gap-6 whitespace-nowrap font-[family-name:var(--font-impact)] text-xl font-extrabold uppercase tracking-wider sm:gap-8 sm:text-4xl"
              >
                <span>We Get the Job Done — From Idea to Production</span>
                <span className="inline-block h-2 w-2 rotate-45 bg-[#07080b] sm:h-2.5 sm:w-2.5" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Client Testimonials Strip — Keeps moving continuously even when hovered */}
      <div className="mx-auto mt-12 max-w-6xl px-4 sm:mt-16 sm:px-6">
        <div className="mb-6 flex flex-col items-center text-center sm:mb-8">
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
            className="theme-fade-left pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#07080b] to-transparent sm:w-24"
          />
          <div
            aria-hidden="true"
            className="theme-fade-right pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#07080b] to-transparent sm:w-24"
          />

          <div className="animate-marquee-reverse gap-3.5 py-2 sm:gap-4">
            {[...TESTIMONIALS, ...TESTIMONIALS].map((item, idx) => (
              <div
                key={`${item.author}-${idx}`}
                onMouseMove={updateCursorGlow}
                className="liquid-glass cursor-glow-surface w-[265px] shrink-0 rounded-2xl p-4 transition-transform duration-200 hover:-translate-y-1 sm:w-[340px] sm:p-5"
              >
                <p className="relative z-10 text-xs leading-relaxed text-[#efebda]/85 sm:text-sm">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="relative z-10 mt-3.5 flex items-center gap-3 border-t border-white/10 pt-3 sm:mt-4">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f14c2f]/20 font-[family-name:var(--font-display)] text-xs font-bold text-[#f14c2f] sm:h-8 sm:w-8">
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

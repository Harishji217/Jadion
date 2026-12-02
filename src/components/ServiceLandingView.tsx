"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ChevronDown } from "lucide-react";
import { CustomCursor } from "@/components/CustomCursor";
import { SmoothScroll } from "@/components/SmoothScroll";
import { LiquidNavbar } from "@/components/LiquidNavbar";
import { ConversionAndFooter } from "@/components/ConversionAndFooter";
import { ProjectInquiryModal } from "@/components/ProjectInquiryModal";
import { Magnetic, updateCursorGlow } from "@/components/Magnetic";
import { SERVICE_ROUTES, ServiceDetailPageData } from "@/data/jadion";

export function ServiceLandingView({
  service,
}: {
  service: ServiceDetailPageData;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const otherServices = SERVICE_ROUTES.filter((s) => s.slug !== service.slug);

  return (
    <div className="theme-page-bg relative min-h-screen bg-[#07080b] text-[#efebda] transition-colors duration-300">
      <SmoothScroll />
      <CustomCursor />
      <LiquidNavbar onStartProject={() => setModalOpen(true)} />

      <main className="relative overflow-hidden pt-24 sm:pt-32">
        <div
          aria-hidden="true"
          className="bg-architect-grid pointer-events-none fixed inset-0 opacity-60"
        />

        {/* Service Hero */}
        <section className="relative mx-auto max-w-5xl px-4 pb-12 sm:px-6 sm:pb-16">
          <Link
            href="/#services"
            className="liquid-glass-pill mb-6 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-xs text-[#efebda]/80 transition hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#f14c2f]" />
            <span>Back to All Services</span>
          </Link>

          <div
            className="font-mono text-xs uppercase tracking-[0.2em]"
            style={{ color: service.accent }}
          >
            {service.eyebrow}
          </div>

          <h1 className="mt-3 font-[family-name:var(--font-display)] text-[clamp(1.9rem,6vw,3.4rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#efebda]">
            {service.h1}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#efebda]/75 sm:text-lg">
            {service.heroSummary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Magnetic strength={0.26}>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="liquid-glass-cta group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white transition hover:scale-[1.03]"
              >
                <span>Start {service.title} Project</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </Magnetic>

            <Link
              href="/#work"
              className="liquid-glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium text-[#efebda] transition hover:border-white/30"
            >
              <span>View Live Work</span>
              <ArrowUpRight className="h-4 w-4 text-[#f14c2f]" />
            </Link>
          </div>
        </section>

        {/* Core Pillars */}
        <section className="relative mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#efebda] sm:text-3xl">
            How Jadion Engineers {service.title}
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {service.highlights.map((item) => (
              <article
                key={item.title}
                onMouseMove={updateCursorGlow}
                className="liquid-glass-strong cursor-glow-surface rounded-2xl p-5"
              >
                <h3 className="relative z-10 font-[family-name:var(--font-display)] text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="relative z-10 mt-2.5 text-sm leading-relaxed text-[#efebda]/72">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Deliverables & Tech Stack */}
        <section className="relative mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
          <div
            onMouseMove={updateCursorGlow}
            className="liquid-glass-stack cursor-glow-surface rounded-3xl p-6 sm:p-8"
          >
            <div className="relative z-10 grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                  What&apos;s Included
                </h2>
                <ul className="mt-4 space-y-3">
                  {service.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2.5 text-sm text-[#efebda]/85"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: service.accent }}
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5">
                <h3 className="font-mono text-xs uppercase tracking-widest text-[#efebda]/60">
                  Production Stack
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {service.stack.map((tech) => (
                    <span
                      key={tech}
                      className="liquid-glass-pill rounded-full px-3.5 py-1.5 font-mono text-xs text-[#efebda]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="relative mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#efebda] sm:text-3xl">
            Frequently Asked Questions
          </h2>

          <div className="mt-6 space-y-3">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="liquid-glass rounded-2xl p-4 sm:p-5"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-white sm:text-lg">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#f14c2f] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm leading-relaxed text-[#efebda]/75">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Cross-links to Other Services */}
        <section className="relative mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-10">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#f14c2f]">
            Explore Other Jadion Capabilities
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="liquid-glass group rounded-2xl p-4 transition hover:border-[#f14c2f]/50"
              >
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-display)] text-sm font-bold text-white group-hover:text-[#f14c2f]">
                    {other.title}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#efebda]/60 group-hover:text-[#f14c2f]" />
                </div>
                <p className="mt-1.5 line-clamp-2 text-xs text-[#efebda]/65">
                  {other.heroSummary}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <ConversionAndFooter onStartProject={() => setModalOpen(true)} />
      </main>

      <ProjectInquiryModal
        open={modalOpen}
        initialTopic={service.title}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}

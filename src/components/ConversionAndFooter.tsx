"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import {
  NAV_LINKS,
  SERVICE_ROUTES,
  SITE_CONFIG,
  getGmailComposeUrl,
  getWhatsAppUrl,
} from "@/data/jadion";
import { Magnetic, updateCursorGlow } from "@/components/Magnetic";
import { trackGenerateLead } from "@/lib/analytics";

interface ConversionAndFooterProps {
  onStartProject: () => void;
}

export function ConversionAndFooter({ onStartProject }: ConversionAndFooterProps) {
  const [quickName, setQuickName] = useState("");
  const [quickEmail, setQuickEmail] = useState("");
  const [quickNote, setQuickNote] = useState("");
  const [sent, setSent] = useState(false);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackGenerateLead("inquiry_form");
    setSent(true);
  };

  return (
    <div id="contact" className="relative pt-8 sm:pt-12">
      {/* Closing Liquid Glass Conversion Banner */}
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          onMouseMove={updateCursorGlow}
          className="liquid-glass-strong cursor-glow-surface relative overflow-hidden rounded-[26px] p-5 sm:rounded-[32px] sm:p-10 lg:p-14"
        >
          {/* Ambient vermilion bloom */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#f14c2f]/20 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-[#38bdf8]/10 blur-[110px]"
          />

          <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="min-w-0 lg:col-span-7">
              <h2 className="font-[family-name:var(--font-impact)] text-[clamp(1.75rem,6.5vw,3.75rem)] font-extrabold uppercase leading-[0.98] tracking-tight text-white">
                Ready to Bring Your{" "}
                <span className="text-[#f14c2f]">Vision to Life?</span>
              </h2>

              <p className="mt-3 max-w-xl text-xs leading-relaxed text-[#efebda]/75 sm:mt-4 sm:text-base">
                Whether you&apos;re launching a flagship website or scaling a
                full-stack web or mobile product globally — Jadion ships clean,
                fast, and conversion-obsessed builds within days.
              </p>

              {/* Direct Conversion Action Buttons: WhatsApp + Email */}
              <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-3.5">
                <Magnetic strength={0.26}>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackGenerateLead("whatsapp_cta")}
                    className="liquid-glass-cta group inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold text-white transition hover:scale-[1.03] sm:gap-2.5 sm:px-6 sm:py-3.5 sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Chat on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </Magnetic>

                <Magnetic strength={0.22}>
                  <a
                    href={getGmailComposeUrl(
                      "Project Inquiry for Jadion",
                      "Hi Jadion team,\n\nI'd like to discuss building a project:"
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-medium text-[#efebda] transition hover:border-white/30 hover:bg-white/10 sm:gap-2.5 sm:px-6 sm:py-3.5 sm:text-sm"
                  >
                    <Mail className="h-4 w-4 text-[#f14c2f]" />
                    <span>{SITE_CONFIG.email}</span>
                  </a>
                </Magnetic>
              </div>
            </div>

            {/* Interactive Quick Inquiry Glass Card */}
            <div className="min-w-0 lg:col-span-5">
              <div className="keep-dark rounded-2xl border border-white/15 bg-[#0b0d13]/85 p-4 text-[#efebda] backdrop-blur-xl sm:rounded-3xl sm:p-6">
                {sent ? (
                  <div className="py-6 text-center">
                    <CheckCircle2 className="mx-auto h-9 w-9 text-[#4ade80]" />
                    <div className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold text-white">
                      Message Ready to Send!
                    </div>
                    <p className="mt-1 text-xs text-[#efebda]/70">
                      Click below to launch WhatsApp or Email with your details
                      attached.
                    </p>
                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                      <a
                        href={getWhatsAppUrl(
                          `Hi Jadion! I'm ${quickName} (${quickEmail}). ${quickNote}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackGenerateLead("whatsapp_cta")}
                        className="liquid-glass-cta rounded-full px-4 py-2 text-xs font-semibold text-white"
                      >
                        Send via WhatsApp
                      </a>
                      <a
                        href={getGmailComposeUrl(
                          `Project Inquiry from ${quickName || "Client"}`,
                          `Name: ${quickName}\nReply Email: ${quickEmail}\n\nProject Details:\n${quickNote}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="liquid-glass rounded-full px-4 py-2 text-xs font-medium text-white transition hover:bg-white/15"
                      >
                        Send via Email
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleQuickSubmit} className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-widest text-[#f14c2f]">
                        Quick Project Brief
                      </span>
                      <button
                        type="button"
                        onClick={onStartProject}
                        className="whitespace-nowrap font-mono text-[10px] text-[#efebda]/60 underline hover:text-white"
                      >
                        Full Configurator ↗
                      </button>
                    </div>

                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={quickName}
                      onChange={(e) => setQuickName(e.target.value)}
                      className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-base text-white placeholder-[#efebda]/40 outline-none focus:border-[#f14c2f] sm:text-sm"
                    />
                    <input
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={quickEmail}
                      onChange={(e) => setQuickEmail(e.target.value)}
                      className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-base text-white placeholder-[#efebda]/40 outline-none focus:border-[#f14c2f] sm:text-sm"
                    />
                    <textarea
                      rows={3}
                      required
                      placeholder="Tell us about your website, app, or software idea..."
                      value={quickNote}
                      onChange={(e) => setQuickNote(e.target.value)}
                      className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-base text-white placeholder-[#efebda]/40 outline-none focus:border-[#f14c2f] sm:text-sm"
                    />

                    <button
                      type="submit"
                      className="liquid-glass-cta flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:brightness-110"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Start Your Project</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Bold Reveal Bottom Cover Footer */}
      <footer className="relative overflow-hidden bg-[#f14c2f] text-[#07080b]">
        <div className="mx-auto max-w-6xl px-4 pb-8 pt-14 sm:px-6 sm:pt-16">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Brand Statement & Direct Phone / Email */}
            <div className="md:col-span-5">
              <div className="inline-flex items-center gap-3 rounded-2xl bg-[#07080b] px-4 py-2.5 shadow-lg">
                <Image
                  src="/brand/jadion-logo-light.png"
                  alt="Jadion"
                  width={878}
                  height={332}
                  className="h-7 w-auto object-contain"
                />
              </div>

              <p className="mt-4 max-w-sm text-sm font-medium leading-relaxed text-[#07080b]/85">
                A modern software, web application, mobile app, and conversion-first
                website development agency engineered for ambitious businesses.
              </p>

              <address className="mt-5 space-y-2.5 not-italic text-xs font-semibold text-[#07080b]/90 sm:text-sm">
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0" />
                  <a
                    href={`tel:${SITE_CONFIG.phoneDisplay.replace(/\s+/g, "")}`}
                    className="underline decoration-[#07080b]/40 underline-offset-4 hover:decoration-[#07080b]"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0" />
                  <a
                    href={getGmailComposeUrl("Project Inquiry for Jadion")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[#07080b]/40 underline-offset-4 hover:decoration-[#07080b]"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </address>
            </div>

            {/* Quick Links & Services */}
            <div className="md:col-span-4">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#07080b]/65">
                    Navigation
                  </div>
                  <ul className="mt-4 space-y-2.5">
                    {NAV_LINKS.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#07080b] transition hover:translate-x-1"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition group-hover:opacity-100" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#07080b]/65">
                    Services
                  </div>
                  <ul className="mt-4 space-y-2.5">
                    {SERVICE_ROUTES.map((srv) => (
                      <li key={srv.slug}>
                        <Link
                          href={`/services/${srv.slug}`}
                          className="group inline-flex items-center gap-1 text-sm font-bold text-[#07080b] transition hover:translate-x-1"
                        >
                          <span>{srv.title}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60 transition group-hover:opacity-100" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* LinkedIn Only */}
            <div className="md:col-span-3">
              <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#07080b]/65">
                Connect
              </div>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={SITE_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#07080b] px-5 py-2.5 text-xs font-semibold text-[#efebda] transition hover:bg-[#1e2028]"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[#f14c2f]" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-75" />
                </a>
              </div>
            </div>
          </div>

          {/* Massive Editorial Statement Reveal: WE ARE JADION */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="mt-12 border-t border-[#07080b]/15 pt-6"
          >
            <div className="font-[family-name:var(--font-impact)] text-[clamp(2.4rem,13vw,9.5rem)] font-extrabold uppercase leading-[0.86] tracking-tight text-[#07080b]">
              WE ARE JADION
            </div>
          </motion.div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="bg-[#07080b] px-4 py-4 text-[#efebda]/75 sm:px-6">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-xs sm:flex-row">
            <div>
              © {new Date().getFullYear()} <strong>Jadion</strong> (jadion.net). All
              rights reserved.
            </div>
            <div className="font-mono text-[11px] text-[#efebda]/55">
              Website Development • Web Apps • Mobile Apps • Custom Softwares
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

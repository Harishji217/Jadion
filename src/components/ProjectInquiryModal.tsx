"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Mail, MessageCircle, Send, X } from "lucide-react";
import { SITE_CONFIG, getGmailComposeUrl, getWhatsAppUrl } from "@/data/jadion";
import { trackGenerateLead } from "@/lib/analytics";

interface ProjectInquiryModalProps {
  open: boolean;
  initialTopic?: string;
  onClose: () => void;
}

const SERVICE_TYPES = [
  "Web Application",
  "Mobile App",
  "Custom Software",
  "Business Website",
];

const BUDGET_RANGES = ["₹25k–₹75k", "₹75k–₹2L", "$1.5k–$5k", "$5k+"];

export function ProjectInquiryModal({
  open,
  initialTopic,
  onClose,
}: ProjectInquiryModalProps) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [serviceType, setServiceType] = useState(SERVICE_TYPES[0]);
  const [budget, setBudget] = useState(BUDGET_RANGES[1]);
  const [brief, setBrief] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialTopic) {
      setBrief(`Interested in: ${initialTopic}`);
    }
  }, [initialTopic]);

  const buildWhatsAppInquiry = () => {
    const msg = `Hi Jadion team! I'm ${name || "looking to start a project"}.
• Service: ${serviceType}
• Budget: ${budget}
• Contact: ${contact || "N/A"}
• Project Brief: ${brief || "Let's discuss scope & timeline."}`;
    return getWhatsAppUrl(msg);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackGenerateLead("inquiry_form");
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={resetAndClose}
          className="fixed inset-0 z-[120] flex items-end justify-center bg-black/75 p-0 backdrop-blur-md sm:items-center sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Start a Project Inquiry"
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="liquid-glass-strong keep-dark relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-3xl p-6 text-[#efebda] sm:rounded-3xl sm:p-8"
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close project inquiry modal"
              className="liquid-glass-pill absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full text-[#efebda] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#f14c2f]">
              Start a Project with Jadion
            </span>
            <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
              Let&apos;s Ship Your Next Build.
            </h3>
            <p className="mt-1.5 text-xs text-[#efebda]/68 sm:text-sm">
              Choose WhatsApp for instant chat, send an email to{" "}
              <a
                href={getGmailComposeUrl(`Project Inquiry: ${serviceType}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f14c2f] underline underline-offset-4"
              >
                {SITE_CONFIG.email}
              </a>
              , or drop your project brief below.
            </p>

            {/* Instant Conversion Channels */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <a
                href={buildWhatsAppInquiry()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackGenerateLead("whatsapp_cta")}
                className="liquid-glass-cta flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-xs font-semibold text-white sm:text-sm"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Now</span>
              </a>

              <a
                href={getGmailComposeUrl(
                  `Project Inquiry: ${serviceType}`,
                  `Hi Jadion team!\n\n• Service: ${serviceType}\n• Budget: ${budget}\n• Name: ${name || "N/A"}\n• Contact: ${contact || "N/A"}\n\nProject Brief:\n${brief || "Let's discuss scope & timeline."}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-xs font-semibold text-[#efebda] hover:bg-white/10 sm:text-sm"
              >
                <Mail className="h-4 w-4 text-[#f14c2f]" />
                <span>Email via Gmail</span>
              </a>
            </div>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-[#22c55e]/35 bg-[#22c55e]/10 p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#4ade80]" />
                <h4 className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold text-white">
                  Brief Prepared &amp; Ready!
                </h4>
                <p className="mt-1.5 text-xs text-[#efebda]/75 sm:text-sm">
                  For the fastest reply within minutes, send your pre-filled brief
                  directly on WhatsApp or via email below.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <a
                    href={buildWhatsAppInquiry()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackGenerateLead("whatsapp_cta")}
                    className="liquid-glass-cta inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Open Pre-Filled WhatsApp</span>
                  </a>
                  <a
                    href={getGmailComposeUrl(
                      `Project Inquiry from ${name || "Client"} (${serviceType})`,
                      `Service: ${serviceType}\nBudget: ${budget}\nContact: ${contact}\n\n${brief}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-[#efebda]"
                  >
                    <Mail className="h-4 w-4 text-[#f14c2f]" />
                    <span>Send via Gmail</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-[#efebda]/60">
                    What are we building?
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {SERVICE_TYPES.map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setServiceType(st)}
                        className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                          serviceType === st
                            ? "bg-[#f14c2f] text-white"
                            : "border border-white/12 bg-white/[0.04] text-[#efebda]/75 hover:text-white"
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-[#efebda]/60">
                    Estimated Budget
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {BUDGET_RANGES.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setBudget(b)}
                        className={`rounded-full px-3 py-1.5 font-mono text-[11px] transition ${
                          budget === b
                            ? "border border-[#f14c2f] bg-[#f14c2f]/20 text-white"
                            : "border border-white/12 bg-white/[0.04] text-[#efebda]/70 hover:text-white"
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-white/12 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder-[#efebda]/40 outline-none focus:border-[#f14c2f]"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Email or WhatsApp #"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className="w-full rounded-xl border border-white/12 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder-[#efebda]/40 outline-none focus:border-[#f14c2f]"
                  />
                </div>

                <textarea
                  rows={3}
                  placeholder="Tell us about your website, app, timeline, or goals..."
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  className="w-full rounded-xl border border-white/12 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder-[#efebda]/40 outline-none focus:border-[#f14c2f]"
                />

                <button
                  type="submit"
                  className="liquid-glass-cta flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold text-white transition hover:brightness-110"
                >
                  <Send className="h-4 w-4" />
                  <span>Prepare Inquiry &amp; Continue</span>
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

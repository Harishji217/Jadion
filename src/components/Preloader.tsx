"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(
      () => setVisible(false),
      reduceMotion ? 120 : 920
    );
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="jadion-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            filter: "blur(14px)",
            transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
          }}
          className="theme-page-bg fixed inset-0 z-[9990] flex items-center justify-center overflow-hidden bg-[#07080b]"
        >
          {/* Radial aperture beams */}
          <motion.div
            initial={{ opacity: 0, scale: 0.65 }}
            animate={{ opacity: [0, 0.85, 0.35], scale: [0.7, 1.15, 1.3] }}
            transition={{ duration: 0.88, ease: "easeOut" }}
            className="pointer-events-none absolute h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(241,76,47,0.24)_0%,rgba(241,76,47,0.06)_45%,transparent_72%)] blur-2xl"
          />

          {/* Sleek Liquid Glass capsule reveal (CSS-synced to data-theme with zero flash) */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="liquid-glass-strong relative flex flex-col items-center gap-4 rounded-3xl px-8 py-6 sm:px-10 sm:py-7"
          >
            <div className="flex items-center gap-3">
              <Image
                src="/brand/jadion-logo-light.png"
                alt="Jadion"
                width={878}
                height={332}
                priority
                className="preloader-logo-light h-9 w-auto object-contain sm:h-11"
              />
              <Image
                src="/brand/jadion-logo-dark.png"
                alt="Jadion"
                width={878}
                height={332}
                priority
                className="preloader-logo-dark h-9 w-auto object-contain sm:h-11"
              />
            </div>

            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] opacity-80">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#f14c2f] shadow-[0_0_10px_#f14c2f]" />
              <span>Software • Web • Mobile</span>
            </div>

            {/* Ultra-fast kinetic progress bar */}
            <div className="h-[2px] w-44 overflow-hidden rounded-full bg-current/15">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left" }}
                className="h-full w-full bg-gradient-to-r from-[#f14c2f] via-[#ff7b61] to-[#f14c2f]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

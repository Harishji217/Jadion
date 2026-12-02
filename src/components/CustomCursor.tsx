"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useTheme } from "@/components/ThemeProvider";

export function CustomCursor() {
  const { theme } = useTheme();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isLink, setIsLink] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const visibleRef = useRef(false);
  const isLinkRef = useRef(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 460, damping: 32, mass: 0.36 });
  const ringY = useSpring(mouseY, { stiffness: 460, damping: 32, mass: 0.36 });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine) and (hover: hover)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncPointerSupport = () => {
      const ok =
        mediaQuery.matches && !reduceMotion.matches && window.innerWidth >= 1024;
      setEnabled(ok);
      if (ok) {
        document.body.classList.add("has-custom-cursor");
      } else {
        document.body.classList.remove("has-custom-cursor");
      }
    };

    syncPointerSupport();

    const onTouchStart = () => {
      setEnabled(false);
      visibleRef.current = false;
      setVisible(false);
      document.body.classList.remove("has-custom-cursor");
    };

    const onMove = (e: MouseEvent) => {
      if (!mediaQuery.matches || window.innerWidth < 1024) return;
      const target = e.target as HTMLElement | null;

      if (target?.tagName === "IFRAME") {
        if (visibleRef.current) {
          visibleRef.current = false;
          setVisible(false);
        }
        return;
      }

      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const clickable = Boolean(
        target?.closest("a, button, [role='button'], input, textarea")
      );
      if (clickable !== isLinkRef.current) {
        isLinkRef.current = clickable;
        setIsLink(clickable);
      }
    };

    const onLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };
    const onEnter = () => {
      visibleRef.current = true;
      setVisible(true);
    };
    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);

    window.addEventListener("resize", syncPointerSupport, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("resize", syncPointerSupport);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const isLight = theme === "light";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Clean hollow ring follower only — theme-aware border */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: isPressed ? 0.84 : isLink ? 1.32 : 1,
        }}
        transition={{ type: "spring", stiffness: 460, damping: 28 }}
        className={`absolute left-0 top-0 h-8 w-8 rounded-full transition-colors duration-150 ${
          isLink
            ? "border-[1.5px] border-[#f14c2f]/90 bg-[#f14c2f]/[0.07] shadow-[0_0_16px_rgba(241,76,47,0.28)]"
            : isLight
            ? "border border-[#15171e]/45 bg-transparent"
            : "border border-white/40 bg-transparent"
        }`}
      />
    </div>
  );
}

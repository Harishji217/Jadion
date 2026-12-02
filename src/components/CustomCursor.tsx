"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useTheme } from "@/components/ThemeProvider";

interface TouchRipple {
  id: number;
  x: number;
  y: number;
}

export function CustomCursor() {
  const { theme } = useTheme();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isLink, setIsLink] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [ripples, setRipples] = useState<TouchRipple[]>([]);
  const [touchActive, setTouchActive] = useState(false);

  const visibleRef = useRef(false);
  const isLinkRef = useRef(false);
  const activeTouchSurfaceRef = useRef<HTMLElement | null>(null);
  const clearSurfaceTimerRef = useRef<number | null>(null);
  const rippleIdRef = useRef(0);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 460, damping: 32, mass: 0.36 });
  const ringY = useSpring(mouseY, { stiffness: 460, damping: 32, mass: 0.36 });

  const touchX = useMotionValue(-100);
  const touchY = useMotionValue(-100);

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

    const activateTouchGlowAt = (clientX: number, clientY: number) => {
      const el = document
        .elementFromPoint(clientX, clientY)
        ?.closest(".cursor-glow-surface") as HTMLElement | null;

      if (activeTouchSurfaceRef.current && activeTouchSurfaceRef.current !== el) {
        activeTouchSurfaceRef.current.removeAttribute("data-touch-active");
      }

      if (el) {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${clientX - rect.left}px`);
        el.style.setProperty("--my", `${clientY - rect.top}px`);
        el.setAttribute("data-touch-active", "true");
        activeTouchSurfaceRef.current = el;
      } else {
        activeTouchSurfaceRef.current = null;
      }
    };

    const scheduleClearTouchGlow = () => {
      if (clearSurfaceTimerRef.current) {
        window.clearTimeout(clearSurfaceTimerRef.current);
      }
      clearSurfaceTimerRef.current = window.setTimeout(() => {
        if (activeTouchSurfaceRef.current) {
          activeTouchSurfaceRef.current.removeAttribute("data-touch-active");
          activeTouchSurfaceRef.current = null;
        }
      }, 220);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        setIsPressed(true);
        return;
      }

      // Touch / pen interaction on mobile & tablet
      if (clearSurfaceTimerRef.current) {
        window.clearTimeout(clearSurfaceTimerRef.current);
      }

      touchX.set(e.clientX);
      touchY.set(e.clientY);
      setTouchActive(true);
      activateTouchGlowAt(e.clientX, e.clientY);

      if (!reduceMotion.matches) {
        const id = ++rippleIdRef.current;
        setRipples((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }]);
        window.setTimeout(() => {
          setRipples((prev) => prev.filter((r) => r.id !== id));
        }, 420);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        if (touchActive) {
          touchX.set(e.clientX);
          touchY.set(e.clientY);
          activateTouchGlowAt(e.clientX, e.clientY);
        }
        return;
      }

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

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        setIsPressed(false);
        return;
      }
      setTouchActive(false);
      scheduleClearTouchGlow();
    };

    const onTouchStart = () => {
      setEnabled(false);
      visibleRef.current = false;
      setVisible(false);
      document.body.classList.remove("has-custom-cursor");
    };

    const onLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };
    const onEnter = () => {
      visibleRef.current = true;
      setVisible(true);
    };

    window.addEventListener("resize", syncPointerSupport, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      if (clearSurfaceTimerRef.current) {
        window.clearTimeout(clearSurfaceTimerRef.current);
      }
      window.removeEventListener("resize", syncPointerSupport);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [mouseX, mouseY, touchActive, touchX, touchY]);

  const isLight = theme === "light";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Desktop Precision Hollow Circle */}
      {enabled && (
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
      )}

      {/* Mobile & Tablet Active Finger Glow Aura */}
      <motion.div
        style={{
          x: touchX,
          y: touchY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: touchActive ? 0.9 : 0,
          scale: touchActive ? 1 : 0.6,
        }}
        transition={{ duration: 0.16 }}
        className="absolute left-0 top-0 h-16 w-16 rounded-full bg-[radial-gradient(circle,rgba(241,76,47,0.32)_0%,rgba(241,76,47,0.08)_55%,transparent_75%)]"
      />

      {/* Mobile & Tablet Tactile Tap Ripples */}
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.div
            key={r.id}
            initial={{ opacity: 0.75, scale: 0.35 }}
            animate={{ opacity: 0, scale: 1.65 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{
              left: r.x,
              top: r.y,
              translateX: "-50%",
              translateY: "-50%",
            }}
            className="absolute h-10 w-10 rounded-full border border-[#f14c2f]/80 bg-[#f14c2f]/15 shadow-[0_0_18px_rgba(241,76,47,0.35)]"
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

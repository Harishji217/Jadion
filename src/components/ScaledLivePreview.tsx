"use client";

import { useEffect, useRef, useState } from "react";

interface ScaledLivePreviewProps {
  src: string;
  title: string;
  virtualWidth?: number;
  loading?: "eager" | "lazy";
  onLoad?: () => void;
}

/**
 * Renders a cross-origin website at full desktop virtual width (`>= 1024px`)
 * and proportionally scales it down via ResizeObserver so the preview appears
 * cleanly zoomed out on any viewport size, while pushing native browser
 * scrollbars outside the `overflow-hidden` clip frame and keeping scroll active.
 */
export function ScaledLivePreview({
  src,
  title,
  virtualWidth = 1040,
  loading = "lazy",
  onLoad,
}: ScaledLivePreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [bounds, setBounds] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateBounds = () => {
      // clientWidth/clientHeight ignore Framer Motion entrance scale transforms
      const nextWidth = el.clientWidth;
      const nextHeight = el.clientHeight;
      if (nextWidth > 0 && nextHeight > 0) {
        setBounds((prev) =>
          prev.width === nextWidth && prev.height === nextHeight
            ? prev
            : { width: nextWidth, height: nextHeight }
        );
      }
    };

    updateBounds();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", updateBounds);
      return () => window.removeEventListener("resize", updateBounds);
    }

    const observer = new ResizeObserver(updateBounds);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const measuredWidth = bounds.width > 0 ? bounds.width : 480;
  const measuredHeight = bounds.height > 0 ? bounds.height : 320;
  const scale = Math.min(Math.max(measuredWidth / virtualWidth, 0.2), 1);

  // Add 20 virtual px to width/height so desktop scrollbars sit outside the clipped frame
  const iframeWidth = virtualWidth + 20;
  const iframeHeight = Math.ceil(measuredHeight / scale) + 20;

  return (
    <div
      ref={containerRef}
      style={{ clipPath: "inset(0)" }}
      className="relative h-full w-full overflow-hidden bg-[#07080b]"
    >
      <iframe
        key={src}
        src={src}
        title={title}
        onLoad={onLoad}
        loading={loading}
        style={{
          width: `${iframeWidth}px`,
          height: `${iframeHeight}px`,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          opacity: bounds.width > 0 ? 1 : 0,
        }}
        className="block border-0 bg-[#07080b] transition-opacity duration-200"
      />
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";

type RipplesEl = {
  ripples: (method: string | Record<string, unknown>, ...args: unknown[]) => void;
};

export function WaterEffect() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (typeof window === "undefined" || !container) return;

    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const g = ctx.createLinearGradient(0, 0, 0, 1024);
      g.addColorStop(0, "#3b0b1a");
      g.addColorStop(0.1, "#6b1831");
      g.addColorStop(0.23, "#8e2342");
      g.addColorStop(0.36, "#7e1f3a");
      g.addColorStop(0.5, "#681830");
      g.addColorStop(0.65, "#501124");
      g.addColorStop(0.8, "#3b0b1a");
      g.addColorStop(0.92, "#290712");
      g.addColorStop(1, "#1e050d");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 1024, 1024);
      container.style.backgroundImage = `url(${canvas.toDataURL("image/png")})`;
    }

    let $el: RipplesEl | null = null;
    let active = true;

    async function initRipples() {
      const jQuery = (await import("jquery")).default;
      const win = window as unknown as Record<string, unknown>;
      win.jQuery = jQuery;
      win.$ = jQuery;

      await import("jquery.ripples");
      if (!active || !container) return;

      $el = jQuery(container) as unknown as RipplesEl;
      try {
        $el.ripples({
          resolution: 512,
          dropRadius: 20,
          perturbance: 0.04,
          interactive: false,
        });
      } catch {
        // WebGL ripples unavailable in headless or restricted contexts.
      }
    }

    void initRipples();

    let lastTime = 0;
    const handleMouseMove = (e: MouseEvent) => {
      if (!$el) return;
      const now = Date.now();
      if (now - lastTime < 16) return;
      lastTime = now;

      try {
        $el.ripples("drop", e.clientX, e.clientY, 15, 0.03);
      } catch {
        // Ignore transient WebGL drop errors.
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      active = false;
      window.removeEventListener("mousemove", handleMouseMove);
      try {
        $el?.ripples("destroy");
      } catch {
        // Ignore cleanup errors.
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: -2,
        pointerEvents: "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      aria-hidden="true"
    />
  );
}

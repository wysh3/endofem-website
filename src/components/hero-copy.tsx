"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";
import { PilotCapture } from "./pilot-capture";

gsap.registerPlugin(SplitText, useGSAP);

export function HeroCopy() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = root.current;
      if (!element) return;

      const heading = element.querySelector<HTMLElement>("h1");
      const rest = element.querySelectorAll<HTMLElement>("p, .pilot-capture-proximity");
      gsap.set(element, { opacity: 1 });

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set([heading, ...rest], { opacity: 1, y: 0 });
        return;
      }

      const timeline = gsap.timeline({ delay: 0.44, defaults: { ease: "power3.out" } });

      if (heading) {
        const split = SplitText.create(heading, {
          type: "lines",
          mask: "lines",
          linesClass: "reveal-line",
        });

        timeline.from(split.lines, {
          yPercent: 110,
          duration: 1.15,
          stagger: 0.1,
        });
      }

      timeline.from(rest, { opacity: 0, y: 20, duration: 0.85, stagger: 0.1 }, "-=0.72");
    },
    { scope: root },
  );

  return (
    <div className="hero-copy" ref={root}>
      <h1>Menstrual blood,<br /><em>not guesswork.</em></h1>
      <p>A 4-layer ambient dry-matrix pad strip paired with a standardized 5-biomarker RT-qPCR &amp; methylation panel, built for gynecologists and NABL-accredited labs.</p>
      <PilotCapture />
    </div>
  );
}

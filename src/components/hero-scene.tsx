"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HeroScene() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = root.current;
      if (!element) return;

      const hero = element.closest<HTMLElement>("#top");
      if (!hero) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(element, { opacity: 1 });
        return;
      }

      gsap.set(element, {
        opacity: 1,
        rotationX: 10,
        rotationZ: -1.1,
        scale: 0.94,
        transformPerspective: 980,
        transformOrigin: "50% 62%",
      });

      const finalBounds = element.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const finalCenter = finalBounds.top + finalBounds.height / 2;

      // One object performs the entire handoff: it begins as the loading mark
      // at viewport centre and lands in the exact element used by the hero.
      gsap.from(element, {
        y: viewportCenter - finalCenter,
        rotationX: 18,
        rotationZ: -3,
        scale: 0.2,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      });

      // Let the object keep its weight as the page moves. It follows the
      // document naturally and only softens near the end of the hero instead
      // of lifting, tilting, or growing in response to the scroll wheel.
      gsap.to(element, {
        autoAlpha: 0,
        ease: "none",
        immediateRender: false,
        scrollTrigger: {
          trigger: element,
          start: "bottom 52%",
          end: "bottom 24%",
          scrub: 1.4,
          invalidateOnRefresh: true,
        },
      });

    },
    { scope: root },
  );

  return (
    <div className="hero-canvas" ref={root} aria-hidden="true">
      <div className="hero-tilt">
        <Image
          className="hero-m-image"
          src="/assets/endofem-hero.webp"
          alt=""
          width={1254}
          height={1254}
          loading="eager"
          fetchPriority="high"
          sizes="(max-width: 600px) 142vw, (max-width: 900px) 112vw, min(1254px, 86.6vw)"
        />
      </div>
    </div>
  );
}

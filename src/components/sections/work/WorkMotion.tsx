"use client";

import { prefersReducedMotion } from "@/lib/motion";
import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import "../chapters.css";

/**
 * Work chapter motion: cards rise and unmask as they enter, the artwork settles from a slight
 * zoom while scrolling, and on wide screens the second column drifts a little slower (depth).
 * Transforms / clip-path only.
 */
export function WorkMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const el = root.current!;
      const q = gsap.utils.selector(el);

      gsap.from(q(".work-head > *"), {
        autoAlpha: 0,
        y: 30,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: q(".work-head")[0], start: "top 85%" },
      });

      // One short entrance per card (opacity + translate only). No clip-path (repaints every frame)
      // and no scroll-scrubbed zoom or column parallax (constant GPU work while scrolling).
      q("[data-work-card]").forEach((card) => {
        gsap
          .timeline({ scrollTrigger: { trigger: card, start: "top 88%", once: true } })
          .from(card.querySelector(".work-media"), { autoAlpha: 0, y: 50, duration: 0.9, ease: "power3.out", clearProps: "transform,opacity,visibility" })
          .from(card.querySelectorAll(".work-card-title, .work-card-summary, .work-tags"), { autoAlpha: 0, y: 16, duration: 0.6, stagger: 0.06, ease: "power3.out", clearProps: "transform,opacity,visibility" }, 0.2);
      });
      const mm = gsap.matchMedia();

      return () => {
        mm.revert();
        ScrollTrigger.refresh();
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className="contents">
      {children}
    </div>
  );
}

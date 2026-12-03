"use client";

import { prefersReducedMotion } from "@/lib/motion";
import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import "../chapters.css";

/**
 * Scroll motion for the Journey chapter (markup stays server-rendered):
 * - the about statement lights up word by word as it scrolls through the viewport
 * - eyebrow line draws in, CTAs and labels fade up
 * - marquees pause while off screen (no work for invisible animations)
 */
export function JourneyMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);

      const marquees = q("[data-marquee]");
      const io = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.target.classList.toggle("is-offscreen", !e.isIntersecting)),
        { rootMargin: "100px" },
      );
      marquees.forEach((m) => io.observe(m));

      if (prefersReducedMotion()) return () => io.disconnect();

      // word-by-word reveal, played once on enter (not scrubbed: per-frame repaints of a large
      // paragraph during scroll were too costly on low-end GPUs)
      gsap.fromTo(
        q(".about-word"),
        { opacity: 0.14 },
        {
          opacity: 1,
          duration: 0.5,
          ease: "power1.out",
          stagger: 0.025,
          scrollTrigger: { trigger: q("[data-reveal-text]")[0], start: "top 72%", once: true },
        },
      );

      gsap.from(q(".eyebrow-line"), {
        scaleX: 0,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: q("[data-eyebrow]")[0], start: "top 85%" },
      });

      q("[data-fade]").forEach((node) =>
        gsap.from(node, {
          autoAlpha: 0,
          y: 24,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: node, start: "top 90%" },
        }),
      );


      return () => {
        io.disconnect();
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

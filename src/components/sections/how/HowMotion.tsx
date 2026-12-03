"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import "../chapters.css";

/**
 * How I Work motion. The stacking itself is CSS sticky; this only:
 * - marks the step currently on top (gold number) and dims the ones stacked underneath
 * - fades the heading and the AI line in once
 * The scroll handler reads 5 rects per frame at most (rAF-throttled) and only toggles attributes.
 */
export function HowMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const steps = Array.from(el.querySelectorAll<HTMLElement>("[data-step]"));
    let ticking = false;
    // sticky offsets only change on resize: read them once there, not on every scroll frame
    let stickTops: number[] = [];
    const readTops = () => {
      stickTops = steps.map((s) => parseFloat(getComputedStyle(s).top) || 0);
    };
    readTops();
    const update = () => {
      ticking = false;
      let current = -1;
      steps.forEach((s, i) => {
        if (s.getBoundingClientRect().top <= stickTops[i] + 2) current = i;
      });
      steps.forEach((s, i) => {
        s.toggleAttribute("data-active", i === current || (current === -1 && i === 0));
        s.toggleAttribute("data-stacked", current > -1 && i < current);
      });
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        window.addEventListener("scroll", onScroll, { passive: true });
        update(); // also correct after a jump (link / keyboard) into the section
      } else window.removeEventListener("scroll", onScroll);
    });
    // the wrapper is display:contents (no box), so watch the section itself
    io.observe(el.querySelector("section") ?? el);

    // equal step heights keep the stack even and let all five leave together
    const list = el.querySelector<HTMLElement>(".how-steps");
    const equalize = () => {
      if (!list) return;
      list.style.removeProperty("--how-step-h");
      const tallest = Math.max(...steps.map((s) => s.offsetHeight));
      list.style.setProperty("--how-step-h", `${tallest}px`);
      readTops();
      update();
    };
    let resizeTimer = 0;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(equalize, 150);
    };
    equalize();
    document.fonts?.ready.then(equalize);
    window.addEventListener("resize", onResize);
    return () => {
      io.disconnect();
      clearTimeout(resizeTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root.current!);
      gsap.from(q(".how-head > *"), {
        autoAlpha: 0,
        y: 24,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: q(".how-head")[0], start: "top 85%", once: true },
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="contents">
      {children}
    </div>
  );
}

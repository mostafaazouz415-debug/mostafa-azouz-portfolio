"use client";

import { useEffect, type ReactNode } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import { ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * One global Lenis instance. Lenis runs its own frame loop (autoRaf) so wheel scrolling can never
 * be swallowed by a loop that failed to start; ScrollTrigger is updated on every Lenis scroll.
 * With reduced motion Lenis is destroyed and the browser's native scrolling takes over.
 */
function LenisBridge() {
  const lenis = useLenis(ScrollTrigger.update);
  useEffect(() => {
    if (lenis && prefersReducedMotion()) lenis.destroy();
  }, [lenis]);
  return null;
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  // --vw = viewport width without the scrollbar (100vw includes it), used by the shared gutter maths
  useEffect(() => {
    const root = document.documentElement;
    const set = () => root.style.setProperty("--vw", `${root.clientWidth}px`);
    set();
    window.addEventListener("resize", set, { passive: true });
    return () => window.removeEventListener("resize", set);
  }, []);

  // While the user is actively scrolling, decorative loops (marquees, shine) pause; they resume a
  // moment after scrolling stops. Keeps low-end GPUs focused on the scroll itself.
  useEffect(() => {
    const root = document.documentElement;
    let timer = 0;
    const onScroll = () => {
      if (!timer) root.classList.add("is-scrolling");
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        root.classList.remove("is-scrolling");
        timer = 0;
      }, 180);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    // lerp 0.16: smooth, but follows the wheel closely
    <ReactLenis root options={{ autoRaf: true, lerp: 0.16 }}>
      <LenisBridge />
      {children}
    </ReactLenis>
  );
}

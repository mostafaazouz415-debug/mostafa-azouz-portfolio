"use client";

import { prefersReducedMotion } from "@/lib/motion";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Custom circle cursor (any fine-pointer device; touch keeps the native behaviour).
 * - a small dot tracks the pointer exactly, a ring follows with easing; both use
 *   mix-blend-mode: difference so they read on light and on ink sections
 * - [data-cursor="hover"]  → ring grows and tints gold, dot hides (links, buttons)
 * - [data-cursor="invert"] → large ring that inverts what's under it (big word)
 * - [data-cursor="view"]   → an ink disc with a label (data-cursor-label) for project cards
 * - press → ring squeezes
 * With reduced motion the ring follows without the trailing ease. Only transform/opacity animate.
 */
const SCALE: Record<string, number> = { default: 1, hover: 64 / 36, invert: 110 / 36, view: 0.4 };

export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = prefersReducedMotion();
    const r = ring.current;
    const d = dot.current;
    const v = view.current;
    if (!fine || !r || !d || !v) return;

    document.documentElement.classList.add("has-cursor");
    gsap.set([r, d, v], { xPercent: -50, yPercent: -50, autoAlpha: 0 });
    gsap.set(v, { scale: 0 });

    // the dot IS the pointer: set directly (no tween), so it never lags behind the hand;
    // only the ring trails a little
    const lag = reduce ? 0.01 : 0.3;
    const rx = gsap.quickTo(r, "x", { duration: lag, ease: "power3" });
    const ry = gsap.quickTo(r, "y", { duration: lag, ease: "power3" });
    const vx = gsap.quickTo(v, "x", { duration: lag, ease: "power3" });
    const vy = gsap.quickTo(v, "y", { duration: lag, ease: "power3" });
    const dx = gsap.quickSetter(d, "x", "px") as (n: number) => void;
    const dy = gsap.quickSetter(d, "y", "px") as (n: number) => void;

    let state = "default";
    const setState = (next: string, label?: string) => {
      if (next === state) return;
      state = next;
      r.dataset.state = next;
      gsap.to(r, { scale: SCALE[next] ?? 1, autoAlpha: next === "view" ? 0 : 1, duration: 0.45, ease: "expo.out" });
      gsap.to(d, { scale: next === "default" ? 1 : 0, duration: 0.3, ease: "power3.out" });
      if (next === "view") {
        if (label) v.textContent = label;
        gsap.to(v, { scale: 1, autoAlpha: 1, duration: 0.5, ease: "expo.out" });
      } else {
        gsap.to(v, { scale: 0, autoAlpha: 0, duration: 0.3, ease: "power3.in" });
      }
    };

    let shown = false;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!shown) {
        shown = true;
        gsap.set([r, d, v], { x: e.clientX, y: e.clientY });
        gsap.to([r, d], { autoAlpha: 1, duration: 0.3 });
      }
      rx(e.clientX);
      ry(e.clientY);
      vx(e.clientX);
      vy(e.clientY);
      dx(e.clientX);
      dy(e.clientY);
    };
    let tone = "";
    const onOver = (e: PointerEvent) => {
      const target = e.target as Element | null;
      const nextTone = target?.closest('[data-tone="dark"]') ? "dark" : "";
      if (nextTone !== tone) {
        tone = nextTone;
        if (tone) document.documentElement.dataset.cursorTone = tone;
        else delete document.documentElement.dataset.cursorTone;
      }
      const el = target?.closest<HTMLElement>("[data-cursor], a, button");
      setState(el?.dataset.cursor ?? (el ? "hover" : "default"), el?.dataset.cursorLabel);
    };
    const onDown = () => gsap.to(state === "view" ? v : r, { scale: (state === "view" ? 1 : SCALE[state]) * 0.85, duration: 0.2, ease: "power3.out" });
    const onUp = () => gsap.to(state === "view" ? v : r, { scale: state === "view" ? 1 : SCALE[state], duration: 0.5, ease: "elastic.out(1, 0.5)" });
    const onLeaveWindow = () => {
      shown = false;
      gsap.to([r, d, v], { autoAlpha: 0, duration: 0.25 });
    };

    // pointerrawupdate (Chromium) fires as soon as the mouse moves, before the frame's event batch
    const moveEvent = "onpointerrawupdate" in window ? "pointerrawupdate" : "pointermove";
    window.addEventListener(moveEvent as "pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("pointerleave", onLeaveWindow);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener(moveEvent as "pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeaveWindow);
    };
  }, []);

  return (
    <>
      <div ref={view} aria-hidden="true" className="cursor-view" />
      <div ref={ring} aria-hidden="true" data-state="default" className="cursor-ring" />
      <div ref={dot} aria-hidden="true" className="cursor-dot" />
    </>
  );
}

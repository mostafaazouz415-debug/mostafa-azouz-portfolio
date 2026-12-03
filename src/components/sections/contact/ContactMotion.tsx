"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import "../chapters.css";

/**
 * Contact entrance, played once per piece (transform + opacity only, nothing scrubbed):
 * heading lines fade up, the two cards rise in turn, the big "Let's work" letters rise
 * out of their line one after another.
 */
export function ContactMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  // pointer light on the cards: a gradient disc that eases toward the pointer (transform only);
  // the rAF loop runs only while the pointer is over a card and stops once it settles
  // the status dot's ping loop pauses while the chapter is off screen
  useEffect(() => {
    const section = root.current!.querySelector("section");
    if (!section) return;
    const io = new IntersectionObserver(([e]) => section.classList.toggle("is-offscreen", !e.isIntersecting));
    io.observe(section);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const cards = Array.from(root.current!.querySelectorAll<HTMLElement>("[data-contact-card]"));
    const offs = cards.map((card) => {
      const glow = card.querySelector<HTMLElement>(".contact-glow");
      if (!glow) return () => {};
      let x = 0, y = 0, tx = 0, ty = 0, raf = 0, inside = false;
      const tick = () => {
        x += (tx - x) * 0.14;
        y += (ty - y) * 0.14;
        glow.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        raf = inside || Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(tick) : 0;
      };
      const onMove = (e: PointerEvent) => {
        const r = card.getBoundingClientRect();
        tx = e.clientX - r.left;
        ty = e.clientY - r.top;
        if (!raf) raf = requestAnimationFrame(tick);
      };
      const onEnter = (e: PointerEvent) => {
        const r = card.getBoundingClientRect();
        // start at the entry point so the light doesn't slide in from a corner
        x = tx = e.clientX - r.left;
        y = ty = e.clientY - r.top;
        inside = true;
        card.setAttribute("data-lit", "");
        if (!raf) raf = requestAnimationFrame(tick);
      };
      const onLeave = () => {
        inside = false;
        card.removeAttribute("data-lit");
      };
      card.addEventListener("pointerenter", onEnter);
      card.addEventListener("pointermove", onMove);
      card.addEventListener("pointerleave", onLeave);
      return () => {
        cancelAnimationFrame(raf);
        card.removeEventListener("pointerenter", onEnter);
        card.removeEventListener("pointermove", onMove);
        card.removeEventListener("pointerleave", onLeave);
      };
    });
    return () => offs.forEach((off) => off());
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root.current!);

      gsap.from(q("[data-contact-fade]"), {
        autoAlpha: 0,
        y: 24,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: q(".contact-head")[0], start: "top 85%", once: true },
      });
      gsap.from(q(".contact-head .eyebrow-line"), {
        scaleX: 0,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: q(".contact-head")[0], start: "top 85%", once: true },
      });
      gsap.from(q("[data-contact-card]"), {
        autoAlpha: 0,
        y: 48,
        duration: 1.1,
        stagger: 0.14,
        ease: "expo.out",
        scrollTrigger: { trigger: q(".contact-grid")[0], start: "top 85%", once: true },
      });
      gsap.from(q(".contact-details > li, .contact-socials > li, .cf > *"), {
        autoAlpha: 0,
        y: 14,
        duration: 0.7,
        stagger: 0.06,
        delay: 0.25,
        ease: "power3.out",
        scrollTrigger: { trigger: q(".contact-grid")[0], start: "top 85%", once: true },
      });
      gsap.from(q(".contact-big-char"), {
        yPercent: 110,
        duration: 1.1,
        stagger: 0.04,
        ease: "expo.out",
        scrollTrigger: { trigger: q(".contact-big")[0], start: "top 92%", once: true },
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

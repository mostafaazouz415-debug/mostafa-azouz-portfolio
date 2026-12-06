"use client";

import { prefersReducedMotion } from "@/lib/motion";
import { useRef, type CSSProperties } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { ActionLink } from "@/components/ui/ActionLink";
import "./hero.css";

export type HeroCopy = {
  name: string;
  role: string;
  word: string;
  script: string;
  whatIDo: string;
  intro: string;
  ctaPrimary: string;
  ctaSecondary: string;
  chips: string[];
  scroll: string;
  photoAlt: string;
};

type Props = {
  copy: HeroCopy;
  rtl: boolean;
  photo: { src: string; width: number; height: number };
};

export function HeroClient({ copy, rtl, photo }: Props) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const reveal = () => el.setAttribute("data-ready", "true");
      if (prefersReducedMotion()) {
        reveal();
        return;
      }
      const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

      // Arabic letters must stay joined: Arabic animates the whole word, Latin animates letters.
      const letters = rtl ? q(".hero-word") : q(".hero-char");

      gsap.set(q(".hero-card"), { autoAlpha: 0, scale: 0.965 });
      gsap.set(letters, { yPercent: 110 });
      // portrait: transform + opacity only (a clip-path reveal repainted the big photo every frame)
      gsap.set(q(".hero-portrait"), { autoAlpha: 0, yPercent: 6, scale: 1.04, transformOrigin: "50% 100%" });
      // reveal like handwriting; final inset is negative so swashes are never clipped
      gsap.set(q(".hero-signature"), { clipPath: rtl ? "inset(-30% -30% -30% 100%)" : "inset(-30% 100% -30% -30%)" });
      gsap.set(q(".hero-chip"), { autoAlpha: 0, scale: 0.6, y: 20 });
      gsap.set(q("[data-in]"), { autoAlpha: 0, y: 22 });
      reveal();

      // ---- entrance: one orchestrated sequence, started when the intro hands over ----
      const entrance = gsap
        .timeline({ defaults: { ease: "expo.out" }, paused: true })
        .to(q(".hero-card"), { autoAlpha: 1, scale: 1, duration: 1.1 }, 0)
        .to(letters, { yPercent: 0, duration: 1.1, stagger: { each: 0.055, from: rtl ? "end" : "start" } }, 0.25)
        .to(q(".hero-portrait"), { autoAlpha: 1, yPercent: 0, scale: 1, duration: 1.4 }, 0.55)
        .to(q("[data-in]"), { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "power3.out" }, 0.95)
        .to(q(".hero-signature"), { clipPath: "inset(-30% -30% -30% -30%)", duration: 1.5, ease: "power2.inOut", onComplete: () => gsap.set(q(".hero-signature"), { clearProps: "clipPath" }) }, 1.05)
        .from(q(".hero-scroll"), { autoAlpha: 0, y: 12, duration: 0.8, ease: "power3.out" }, 1.6)
        .to(q(".hero-chip"), { autoAlpha: 1, scale: 1, y: 0, duration: 0.9, stagger: 0.14, ease: "back.out(1.8)" }, 1.4)
        .add(() => {
          // free the chips' transform for CSS hover once the entrance is done
          gsap.set(q(".hero-chip"), { clearProps: "scale" });
        });
      // safety net: on a busy first load (slow frames) the entrance can crawl; never leave the
      // photo or the chips half-shown — jump to the end if it hasn't finished in time
      let safety = 0;
      const startEntrance = () => {
        entrance.play();
        safety = window.setTimeout(() => {
          if (entrance.progress() < 1) entrance.progress(1);
        }, (entrance.duration() + 1.2) * 1000);
      };
      if (document.documentElement.classList.contains("intro-active")) window.addEventListener("intro:done", startEntrance, { once: true });
      else startEntrance();

      // ---- pointer: depth parallax on the light layers, letters lift; the portrait stays still ----
      const cleanups: Array<() => void> = [() => clearTimeout(safety)];
      if (fine) {
        const layer = (sel: string, amt: number) => {
          const node = q(sel)[0];
          if (!node) return null;
          return { x: gsap.quickTo(node, "x", { duration: 1, ease: "power3" }), y: gsap.quickTo(node, "y", { duration: 1, ease: "power3" }), amt };
        };
        const layers = [
          // inner wrapper, not .hero-title: that one is centred with CSS `translate`, which GSAP
          // would fold into its own x and then animate away (the word jumped sideways)
          layer(".hero-title-inner", -14),
          layer(".hero-word-outline", -14), // moves exactly with the word it outlines
          layer(".hero-signature", 22),
          layer(".hero-chip-1", 30),
          layer(".hero-chip-2", -26),
          layer(".hero-chip-3", 24),
        ].filter((l) => l !== null);

        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;
          layers.forEach((l) => {
            l.x(nx * l.amt);
            l.y(ny * l.amt * 0.6);
          });
        };
        const chars = rtl ? [] : q(".hero-char");
        const outlineChars = rtl ? [] : q(".hero-outline-char");
        const settleChars = () => {
          gsap.to(chars, { y: 0, color: "#0e0e0e", duration: 0.6, ease: "power3.out", overwrite: "auto" });
          gsap.to(outlineChars, { y: 0, autoAlpha: 0, duration: 0.4, ease: "power2.out", overwrite: "auto" });
        };

        // keep the outline copy exactly on the real word (measured, so fonts/sizes always match)
        const outline = q(".hero-word-outline")[0] as HTMLElement | undefined;
        const realWord = q(".hero-word-mask .hero-word")[0] as HTMLElement | undefined;
        const outlineWord = q(".hero-word-outline .hero-word")[0] as HTMLElement | undefined;
        const alignOutline = () => {
          if (!outline || !realWord || !outlineWord) return;
          const a = realWord.getBoundingClientRect();
          const b = outlineWord.getBoundingClientRect();
          outline.style.left = `${(parseFloat(outline.style.left) || 0) + (a.left - b.left)}px`;
          outline.style.top = `${(parseFloat(outline.style.top) || 0) + (a.top - b.top)}px`;
        };
        entrance.add(alignOutline);
        const onResize = () => alignOutline();
        window.addEventListener("resize", onResize);
        cleanups.push(() => window.removeEventListener("resize", onResize));
        const onLeave = () => {
          layers.forEach((l) => {
            l.x(0);
            l.y(0);
          });
          // a fast exit can skip a letter's own pointerleave: put every letter back
          settleChars();
        };
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
        window.addEventListener("blur", onLeave);
        cleanups.push(() => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
          window.removeEventListener("blur", onLeave);
        });

        // each serif letter lifts and warms to gold under the cursor
        if (!rtl) {
          chars.forEach((c, i) => {
            const o = outlineChars[i];
            const enter = () => {
              alignOutline();
              gsap.to(c, { y: -14, color: "#d49927", duration: 0.5, ease: "expo.out", overwrite: "auto" });
              if (o) gsap.to(o, { y: -14, autoAlpha: 1, duration: 0.5, ease: "expo.out", overwrite: "auto" });
            };
            const leave = () => {
              gsap.to(c, { y: 0, color: "#0e0e0e", duration: 0.9, ease: "elastic.out(1, 0.45)", overwrite: "auto" });
              if (o) gsap.to(o, { y: 0, autoAlpha: 0, duration: 0.45, ease: "power2.out", overwrite: "auto" });
            };
            c.addEventListener("pointerenter", enter);
            c.addEventListener("pointerleave", leave);
            cleanups.push(() => {
              c.removeEventListener("pointerenter", enter);
              c.removeEventListener("pointerleave", leave);
            });
          });
        }
      }

      // No scrubbed scroll-out on the hero: scaling the whole hero card every scroll frame was the
      // single most expensive effect on low-end GPUs. Only the small scroll cue fades.
      const cue = gsap.to(q(".hero-scroll"), {
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "+=160", scrub: true },
      });

      // the gold shine only runs while the hero is on screen
      const shine = ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        toggleClass: { targets: q(".hero-signature, .hero-scroll"), className: "is-shining" },
      });
      cleanups.push(() => shine.kill());

      return () => {
        cleanups.forEach((fn) => fn());
        cue.scrollTrigger?.kill();
        ScrollTrigger.refresh();
      };
    },
    { scope: root, dependencies: [] },
  );

  return (
    <section
      id="top"
      ref={root}
      tabIndex={-1}
      data-ready="false"
      aria-labelledby="hero-title"
      className="hero"
      style={{ "--photo-ratio": `${photo.width} / ${photo.height}` } as CSSProperties}
    >
      <div className="hero-card">
        <div className="hero-title">
          <h1 id="hero-title" className="sr-only">
            {copy.name} — {copy.role}
          </h1>
          <div className="hero-title-inner">
          <span className="hero-word-mask" aria-hidden="true" data-cursor="invert">
            <span className="hero-word">
              {rtl
                ? copy.word
                : [...copy.word].map((ch, i) => (
                    <span key={i} className="hero-char">
                      {ch}
                    </span>
                  ))}
            </span>
          </span>
          <p className="hero-name" data-in aria-hidden="true">
            {copy.name}
          </p>
          </div>
        </div>

        <div className="hero-stage">
          <div className="hero-portrait">
            <Image
              src={photo.src}
              alt={copy.photoAlt}
              width={photo.width}
              height={photo.height}
              quality={90}
              preload
              sizes="(min-width: 1024px) 42vw, 90vw"
            />
          </div>
          {/* an outline-only copy of the big word, above the photo and aligned on the real word:
              a lifted letter shows its outline over the face, so the "d" still reads as a d */}
          {!rtl && (
            <span className="hero-word-outline" aria-hidden="true">
              <span className="hero-word">
                {[...copy.word].map((ch, i) => (
                  <span key={i} className="hero-outline-char">
                    {ch}
                  </span>
                ))}
              </span>
            </span>
          )}
          <span className="hero-signature" aria-hidden="true">
            {copy.script}
          </span>
          {copy.chips.map((chip, i) => (
            <span key={chip} className={`hero-chip hero-chip-${i + 1}`} data-cursor="hover">
              {chip}
            </span>
          ))}
        </div>

        <div className="hero-intro">
          <h2 data-in>{copy.whatIDo}</h2>
          <p data-in>{copy.intro}</p>
          <div className="hero-ctas" data-in>
            <ActionLink href="#contact" label={copy.ctaPrimary} variant="solid" />
            <ActionLink href="#work" label={copy.ctaSecondary} variant="link" />
          </div>
        </div>

        <div className="hero-scroll" aria-hidden="true">
          <svg width="20" height="26" viewBox="0 0 20 26" fill="none">
            <rect x="1.5" y="1" width="17" height="24" rx="8.5" stroke="currentColor" strokeWidth="1.6" />
            <path className="hero-scroll-wheel" d="M10 6.5v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          {copy.scroll}
        </div>
      </div>
    </section>
  );
}

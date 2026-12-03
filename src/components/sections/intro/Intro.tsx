"use client";

import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { gsap } from "@/lib/gsap";
import { createIntroSound, type IntroSound } from "./introSound";
import "./intro.css";

type Copy = { lead: string; steps: string[]; final: string; tagline: string; skip: string; soundOn: string; soundOff: string; soundTap: string };
type SoundState = "on" | "off" | "blocked";
const MUTE_KEY = "intro-muted";

/** Inline script for <head>: decides before first paint whether the intro plays (once per session). */
// Home page only: inner pages (/work …) open straight away, and the navbar doesn't wait for a hero.
export const introGateScript = `try{var h=document.documentElement;if(/^\\/(en|ar)\\/?$/.test(location.pathname)){h.classList.add('is-home');if(!sessionStorage.getItem('intro-seen')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){h.classList.add('intro-active')}}}catch(e){}`;

/**
 * Intro: a sentence in the centre, then the process words one after another (slow → fast),
 * then the last word grows until it fills the screen and opens onto the hero.
 * Plays once per session, can be skipped (button / Esc), never blocks reduced-motion users.
 */
export function Intro({ copy }: { copy: Copy }) {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);
  const [sound, setSound] = useState<SoundState>("blocked");
  const audio = useRef<IntroSound | null>(null);
  const lenis = useLenis();

  const toggleSound = async () => {
    const s = audio.current;
    if (!s) return;
    if (sound === "on") {
      s.setMuted(true);
      setSound("off");
      try {
        localStorage.setItem(MUTE_KEY, "1");
      } catch {
        /* storage blocked */
      }
      return;
    }
    s.setMuted(false);
    if (await s.unlock()) setSound("on");
    try {
      localStorage.removeItem(MUTE_KEY);
    } catch {
      /* storage blocked */
    }
  };

  // no scrolling while the intro plays
  useEffect(() => {
    if (!lenis || !document.documentElement.classList.contains("intro-active")) return;
    lenis.stop();
    const resume = () => lenis.start();
    window.addEventListener("intro:done", resume, { once: true });
    return () => window.removeEventListener("intro:done", resume);
  }, [lenis]);

  useEffect(() => {
    const html = document.documentElement;
    const el = root.current;
    if (!el || !html.classList.contains("intro-active")) return;

    // sound: starts if the browser allows it; otherwise the first tap/click/key turns it on
    const s = createIntroSound();
    audio.current = s;
    let skipped = false;
    let mutedPref = false;
    try {
      mutedPref = localStorage.getItem(MUTE_KEY) === "1";
    } catch {
      /* storage blocked */
    }
    const cue = (play: (snd: IntroSound) => void) => () => {
      if (s && !skipped) play(s);
    };
    const tryUnlock = async () => {
      if (!s || mutedPref) return;
      if (await s.unlock()) {
        setSound("on");
        removeUnlock();
      }
    };
    const onFirstInput = (e: Event) => {
      const t = e.target as Element | null;
      if (t?.closest?.(".intro-skip, .intro-sound")) return; // those buttons handle themselves
      if (e instanceof KeyboardEvent && e.key === "Escape") return;
      tryUnlock();
    };
    const removeUnlock = () => {
      window.removeEventListener("pointerdown", onFirstInput);
      window.removeEventListener("keydown", onFirstInput);
    };
    if (s) {
      if (mutedPref) {
        s.setMuted(true);
        requestAnimationFrame(() => setSound("off"));
      } else {
        tryUnlock();
        window.addEventListener("pointerdown", onFirstInput);
        window.addEventListener("keydown", onFirstInput);
      }
    }

    const finish = () => {
      try {
        sessionStorage.setItem("intro-seen", "1");
      } catch {
        /* storage blocked */
      }
      removeUnlock();
      s?.fadeOutAndClose(skipped ? 0.3 : 1.2);
      html.classList.remove("intro-active");
      window.dispatchEvent(new Event("intro:done"));
      setDone(true);
    };

    const q = gsap.utils.selector(el);
    const steps = q(".intro-step");
    const tl = gsap.timeline({ onComplete: finish });

    // 1) the sentence (a warm pad swells underneath)
    tl.call(cue((snd) => snd.pad(2.05)))
      .fromTo(q(".intro-lead"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out" })
      .to(q(".intro-lead"), { autoAlpha: 0, y: -16, duration: 0.45, ease: "power2.in" }, "+=0.7");

    // 2) the words, one after another, slow then fast — a deep heartbeat on each word that
    // accelerates with them
    const holds = [0.42, 0.34, 0.27, 0.21, 0.17, 0.14, 0.12, 0.11];
    steps.forEach((step, i) => {
      tl.call(cue((snd) => snd.beat(i, steps.length)));
      tl.fromTo(step, { autoAlpha: 0, yPercent: 40 }, { autoAlpha: 1, yPercent: 0, duration: 0.18, ease: "power2.out" });
      tl.to(step, { autoAlpha: 0, yPercent: -40, duration: 0.14, ease: "power2.in" }, `+=${holds[i] ?? 0.1}`);
    });

    // 3) the final word lands (impact), then grows until it fills the screen (whoosh) and opens onto the hero
    tl.call(cue((snd) => snd.impact()))
      .fromTo(q(".intro-final"), { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: "expo.out" })
      .fromTo(q(".intro-tagline"), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" }, "<0.15")
      .to(q(".intro-tagline"), { autoAlpha: 0, duration: 0.25 }, "+=0.5")
      .call(cue((snd) => snd.whoosh(1.1)), undefined, "<")
      .to(q(".intro-final"), { scale: 26, duration: 1.1, ease: "expo.in" }, "<")
      .to(el, { autoAlpha: 0, duration: 0.35, ease: "power1.out" }, "-=0.2");

    // skipping jumps to the end without firing every sound at once
    const skip = () => {
      skipped = true;
      tl.progress(1);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && skip();
    window.addEventListener("keydown", onKey);
    q(".intro-skip")[0]?.addEventListener("click", skip);
    return () => {
      window.removeEventListener("keydown", onKey);
      removeUnlock();
      tl.kill();
    };
  }, []);

  if (done) return null;

  return (
    <div ref={root} className="intro" role="presentation" aria-hidden="true">
      <p className="intro-lead">{copy.lead}</p>
      {copy.steps.map((s, i) => (
        <p key={s} className="intro-step">
          <span className="intro-step-word">{s}</span>
          <span className="intro-step-num">{String(i + 1).padStart(2, "0")}</span>
        </p>
      ))}
      <div className="intro-end">
        <p className="intro-final">{copy.final}</p>
        <p className="intro-tagline">{copy.tagline}</p>
      </div>
      <button type="button" className="intro-skip" tabIndex={-1}>
        {copy.skip}
      </button>
      <button type="button" className="intro-sound" data-state={sound} tabIndex={-1} onClick={toggleSound}>
        <span className="intro-sound-bars" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        {sound === "on" ? copy.soundOn : sound === "off" ? copy.soundOff : copy.soundTap}
      </button>
    </div>
  );
}

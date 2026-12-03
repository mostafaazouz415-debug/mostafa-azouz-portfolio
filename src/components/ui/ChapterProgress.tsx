"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { useLenis } from "lenis/react";
import { prefersReducedMotion } from "@/lib/motion";

type Props = {
  ids: readonly string[];
  labels: string[];
  label: string;
  /** Seconds to wait before entering (lets the hero lead). */
  enterDelay?: number;
};

const pad = (n: number) => String(n).padStart(2, "0");
const STEP = 38; // 22px dot slot + 16px gap

/**
 * Figma "Chapter progress": the counter rolls to the current chapter, one ring glides to the
 * active dot, dots are links with a label that slides out on hover/focus. CSS transitions only.
 */
export function ChapterProgress({ ids, labels, label, enterDelay = 0 }: Props) {
  const [active, setActive] = useState(0);
  const lenis = useLenis();
  // chapters marked data-tone="dark" switch the indicator to light colours
  const [dark, setDark] = useState(false);
  // only pages that actually have these chapters (the home page) show the indicator
  const [present, setPresent] = useState(true);

  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const raf = requestAnimationFrame(() => setPresent(els.length > 1));
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          setActive(ids.indexOf(e.target.id));
          setDark((e.target as HTMLElement).dataset.tone === "dark");
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [ids]);

  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    if (lenis && !prefersReducedMotion()) lenis.scrollTo(id === "top" ? 0 : target, { duration: 1.2 });
    else target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  if (!present) return null;

  return (
    <nav
      aria-label={label}
      // centred in the hero's side margin, so it never overlaps the content column of any chapter
      style={{ insetInlineEnd: "calc(32px + var(--hero-margin, 64px) / 2 - 11px)", animationDelay: `${enterDelay}s` }}
      className={`chapter-progress fixed top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 font-ui text-[15px] font-medium transition-colors duration-500 lg:flex ${dark ? "text-card" : "text-ink"}`}
    >
      <span className="relative block h-[1.2em] overflow-hidden tabular-nums leading-[1.2]" aria-hidden="true">
        <span className="chapter-counter block" style={{ transform: `translateY(${-active * 1.2}em)` }}>
          {ids.map((id, i) => (
            <span key={id} className="block">
              {pad(i + 1)}
            </span>
          ))}
        </span>
      </span>
      <ol className="relative flex flex-col items-center gap-4">
        <span
          aria-hidden="true"
          className="chapter-ring pointer-events-none absolute start-0 top-0 size-[22px] rounded-full border-[1.5px] border-current"
          style={{ transform: `translateY(${active * STEP}px)` }}
        />
        {ids.map((id, i) => (
          <li key={id} className="group relative grid size-[22px] place-items-center">
            <a
              href={`#${id}`}
              aria-label={labels[i]}
              aria-current={active === i ? "step" : undefined}
              data-cursor="hover"
              onClick={(e) => go(e, id)}
              className="peer grid size-[22px] place-items-center rounded-full"
            >
              {/* light until reached; visited chapters fill in as you move down the page */}
              <span
                className={`block size-[7px] rounded-full transition-[background-color,scale] duration-500 group-hover:scale-125 group-hover:bg-accent ${
                  i <= active ? (dark ? "bg-card" : "bg-ink") : dark ? "bg-white/25" : "bg-faint"
                }`}
              />
            </a>
            <span className="chapter-tip pointer-events-none absolute end-full me-3 whitespace-nowrap rounded-md bg-ink px-2.5 py-1.5 text-[12px] font-semibold text-card">
              {labels[i]}
            </span>
          </li>
        ))}
      </ol>
      <span aria-hidden="true" className={`transition-colors duration-500 ${active === ids.length - 1 ? "" : dark ? "text-white/30" : "text-faint"}`}>
        {pad(ids.length)}
      </span>
    </nav>
  );
}

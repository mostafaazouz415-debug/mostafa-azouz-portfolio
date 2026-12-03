"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { prefersReducedMotion } from "@/lib/motion";
import type { ProjectCover, ProjectType } from "@/content/projects";
import "../sections/chapters.css"; // shared eyebrow / button-on-ink styles
import "./projects.css";

export type BrowserItem = {
  slug: string;
  type: ProjectType;
  typeLabel: string;
  name: string;
  title: string;
  summary: string;
  tags: string[];
  cover?: ProjectCover;
  href: string;
};

type Filter = "all" | ProjectType;

type Props = {
  items: BrowserItem[];
  types: { id: ProjectType; label: string; count: number }[];
  labels: { all: string; filter: string; showing: string; view: string };
};

const LEAVE_MS = 180;

/**
 * Filter bar + grid. Filtering: the visible cards fade out (180 ms), the set switches, and the new
 * cards rise in one after another. Cards also rise in once as they scroll into view.
 * CSS transitions on transform/opacity only; the chosen type is kept in the URL (?type=…).
 */
export function ProjectsBrowser({ items, types, labels }: Props) {
  const [filter, setFilter] = useState<Filter>("all");
  const grid = useRef<HTMLUListElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const io = useRef<IntersectionObserver | null>(null);
  const timer = useRef(0);

  // deep link: /work?type=mobile
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("type");
    if (!q || !types.some((t) => t.id === q)) return;
    const raf = requestAnimationFrame(() => setFilter(q as Filter));
    return () => cancelAnimationFrame(raf);
  }, [types]);

  // cards rise in once as they enter the viewport
  useEffect(() => {
    const reduce = prefersReducedMotion();
    io.current = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          (e.target as HTMLElement).setAttribute("data-in", "");
          io.current?.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    grid.current?.querySelectorAll<HTMLElement>(".pw-card").forEach((c) => (reduce ? c.setAttribute("data-in", "") : io.current!.observe(c)));
    return () => {
      io.current?.disconnect();
      clearTimeout(timer.current);
    };
  }, []);

  // after a filter change: the newly shown cards rise in, staggered
  useLayoutEffect(() => {
    const el = grid.current;
    if (!el) return;
    el.removeAttribute("data-leaving");
    // phones: the filter row scrolls sideways — keep the chosen chip in view
    const bar = barRef.current;
    const chip = bar?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (bar && chip && bar.scrollWidth > bar.clientWidth) {
      const target = chip.offsetLeft - (bar.clientWidth - chip.offsetWidth) / 2;
      bar.scrollTo({ left: target, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }
    if (prefersReducedMotion()) return;
    const shown = Array.from(el.querySelectorAll<HTMLElement>(".pw-card:not([hidden])"));
    shown.forEach((c) => c.removeAttribute("data-in"));
    void el.offsetHeight; // commit the hidden state before animating back in
    shown.forEach((c, i) => {
      const r = c.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) {
        c.style.setProperty("--d", `${Math.min(i, 8) * 55}ms`);
        c.setAttribute("data-in", "");
      } else io.current?.observe(c);
    });
  }, [filter]);

  const choose = (next: Filter) => {
    if (next === filter) return;
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("type");
    else url.searchParams.set("type", next);
    window.history.replaceState(null, "", url);
    if (prefersReducedMotion()) {
      setFilter(next);
      return;
    }
    grid.current?.setAttribute("data-leaving", "");
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setFilter(next), LEAVE_MS);
  };

  const visible = filter === "all" ? items.length : items.filter((p) => p.type === filter).length;
  const chips: { id: Filter; label: string; count: number }[] = [{ id: "all", label: labels.all, count: items.length }, ...types];

  return (
    <section className="pw-browser" aria-label={labels.filter}>
      <div className="pw-filter-wrap">
        <div className="pw-inner">
          <div ref={barRef} className="pw-filter" role="group" aria-label={labels.filter}>
            {chips.map((c) => (
              <button
                key={c.id}
                type="button"
                className="pw-chip"
                aria-pressed={filter === c.id}
                onClick={() => choose(c.id)}
                data-cursor="hover"
              >
                <span>{c.label}</span>
                <span className="pw-chip-count">{String(c.count).padStart(2, "0")}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {labels.showing.replace("{n}", String(visible))}
      </p>

      <ul ref={grid} className="pw-grid pw-inner">
        {items.map((p, i) => (
          <li key={p.slug} className="pw-card" hidden={filter !== "all" && p.type !== filter} style={{ "--d": `${(i % 3) * 70}ms` } as CSSProperties}>
            <a href={p.href} className="pw-link" data-cursor="view" data-cursor-label={labels.view}>
              <div className="pw-media">
                {p.cover ? (
                  <Image
                    src={p.cover.src}
                    alt=""
                    fill
                    sizes="(min-width: 1200px) 30vw, (min-width: 700px) 46vw, 92vw"
                    quality={80}
                    className="pw-cover"
                    style={p.cover.focus ? { objectPosition: p.cover.focus } : undefined}
                  />
                ) : (
                  // designed placeholder until the project's cover arrives
                  <div className="pw-ph" aria-hidden="true">
                    <span className="pw-ph-type">{p.typeLabel}</span>
                    <span className="pw-ph-name">{p.name}</span>
                    <svg className="pw-ph-star" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c.6 6.3 5.7 11.4 12 12-6.3.6-11.4 5.7-12 12-.6-6.3-5.7-11.4-12-12C6.3 11.4 11.4 6.3 12 0Z" />
                    </svg>
                  </div>
                )}
              </div>
              <p className="pw-type">{p.typeLabel}</p>
              <h2 className="pw-card-title">
                <span>{p.title}</span>
              </h2>
              <p className="pw-summary">{p.summary}</p>
              <ul className="pw-tags" aria-label={p.name}>
                {p.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

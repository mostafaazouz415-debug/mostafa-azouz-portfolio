"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { useLenis } from "lenis/react";
import { prefersReducedMotion } from "@/lib/motion";
import "../sections/chapters.css";
import "./projects.css";
import "./detail.css";

type ViewImage = { src: string; width: number; height: number; alt: string };
/** the whole project: one group per frame (a long design's slices stay together), opened at `start` */
type View = { caption: string; groups: ViewImage[][]; start: number };

/** the largest next/image candidate up to 2048px (the sources are ~2000px), so the view is sharp but light */
function largestSrc(img: HTMLImageElement) {
  const candidates = (img.srcset || "")
    .split(",")
    .map((c) => c.trim().split(/\s+/))
    .map(([url, w]) => ({ url, w: parseInt(w) || 0 }))
    .filter((c) => c.url && c.w <= 2048)
    .sort((a, b) => b.w - a.w);
  return candidates[0]?.url || img.currentSrc || img.src;
}

/**
 * Project page motion: every [data-reveal] block and related-project card rises in once when it
 * enters the viewport (CSS transition on transform/opacity, toggled by one IntersectionObserver).
 * Double-clicking a case-study image (or the banner) opens it full screen; long designs scroll.
 */
type Labels = { close: string; viewer: string };

/** touch screens: one tap opens the viewer (double-tap is the browser's own gesture there) */
const isTouch = () => window.matchMedia("(hover: none)").matches;

export function DetailReveal({ children, labels }: { children: ReactNode; labels: Labels }) {
  const root = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<View | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const targets = el.querySelectorAll<HTMLElement>("[data-reveal], .pw-card");
    if (prefersReducedMotion()) {
      targets.forEach((t) => t.setAttribute("data-in", ""));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.setAttribute("data-in", "");
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -6% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  const open = (e: MouseEvent) => {
    const frame = (e.target as Element).closest<HTMLElement>(".pd-figure-frame, .pd-banner-frame");
    if (!frame || !root.current) return;
    // every image of the project, in page order — the viewer shows the full case study
    const frames = [...root.current.querySelectorAll<HTMLElement>(".pd-banner-frame, .pd-figure-frame")].filter((f) => f.querySelector("img"));
    const start = frames.indexOf(frame);
    if (start < 0) return;
    window.getSelection()?.removeAllRanges();
    setView({
      caption: root.current.querySelector(".pd-title")?.textContent || "Project",
      start,
      groups: frames.map((f) =>
        [...f.querySelectorAll("img")].map((i) => ({ src: largestSrc(i), width: i.naturalWidth || i.width, height: i.naturalHeight || i.height, alt: i.alt })),
      ),
    });
  };

  return (
    <div ref={root} className="contents" onDoubleClick={(e) => !isTouch() && open(e)} onClick={(e) => isTouch() && open(e)}>
      {children}
      {view && <ImageViewer view={view} labels={labels} onClose={() => setView(null)} />}
    </div>
  );
}

function ImageViewer({ view, labels, onClose }: { view: View; labels: Labels; onClose: () => void }) {
  const lenis = useLenis();
  const closeBtn = useRef<HTMLButtonElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const close = useCallback(() => onClose(), [onClose]);

  // open at the image that was double-clicked; images above it can settle a few pixels as they load,
  // so stay anchored to it until the visitor scrolls on their own
  useEffect(() => {
    const inner = body.current;
    const box = inner?.parentElement;
    const target = inner?.children[view.start] as HTMLElement | undefined;
    if (!inner || !box || !target) return;
    let pinned = true;
    const align = () => {
      if (!pinned) return;
      const bar = (box.firstElementChild as HTMLElement).getBoundingClientRect().bottom;
      box.scrollTop += target.getBoundingClientRect().top - bar;
    };
    const release = () => (pinned = false);
    align();
    inner.addEventListener("load", align, true);
    box.addEventListener("wheel", release, { passive: true, once: true });
    box.addEventListener("touchstart", release, { passive: true, once: true });
    box.addEventListener("keydown", release, { once: true });
    const stop = window.setTimeout(release, 4000);
    return () => {
      window.clearTimeout(stop);
      inner.removeEventListener("load", align, true);
      box.removeEventListener("wheel", release);
      box.removeEventListener("touchstart", release);
      box.removeEventListener("keydown", release);
    };
  }, [view.start]);

  useEffect(() => {
    const back = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    lenis?.stop();
    html.style.overflow = "hidden";
    closeBtn.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      html.style.overflow = "";
      lenis?.start();
      back?.focus?.({ preventScroll: true });
    };
  }, [lenis, close]);

  return (
    <div
      className="pd-viewer"
      role="dialog"
      aria-modal="true"
      aria-label={`${view.caption} — ${labels.viewer}`}
      data-tone="dark"
      data-lenis-prevent
      onClick={(e) => e.stopPropagation()}
      onDoubleClick={(e) => {
        e.stopPropagation();
        if (isTouch()) return; // on phones a double-tap is for zooming, not closing
        window.getSelection()?.removeAllRanges();
        close();
      }}
    >
      <div className="pd-viewer-bar">
        <p className="pd-viewer-caption">{view.caption}</p>
        <button ref={closeBtn} type="button" className="pd-viewer-close" onClick={close} data-cursor="hover">
          {labels.close} <span aria-hidden="true">✕</span>
        </button>
      </div>
      <div ref={body} className="pd-viewer-body">
        {view.groups.map((group, gi) => (
          <div key={group[0]?.src ?? gi} className="pd-viewer-group">
            {group.map((img) => (
              // plain <img>: the source is already the optimised next/image candidate
              // eslint-disable-next-line @next/next/no-img-element
              <img key={img.src} src={img.src} alt={img.alt} width={img.width} height={img.height} loading="lazy" decoding="async" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

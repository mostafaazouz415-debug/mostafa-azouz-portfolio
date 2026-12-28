"use client";

import { useRef, type MouseEvent, type PointerEvent } from "react";
import { useLenis } from "lenis/react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

type Props = {
  href: string;
  label: string;
  /** solid = black pill; accent = gold pill; outline = ink border, gold fill on hover; link = underlined text (underline redraws). */
  variant?: "solid" | "accent" | "outline" | "link";
  className?: string;
  /** opens in a new tab (files, other sites) */
  external?: boolean;
};

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M3.5 10.5 10.5 3.5M5 3.5h5.5V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * CTA. The pill never moves and the label never flips: on hover the fill sweeps in and the arrow
 * inside the circle "reloads" (flies out, a fresh one flies in). Press: slight scale + ripple.
 * In-page hashes scroll through Lenis.
 */
export function ActionLink({ href, label, variant = "solid", className = "", external = false }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const lenis = useLenis();

  const onDown = (e: PointerEvent<HTMLAnchorElement>) => {
    if (variant === "link" || !ref.current || prefersReducedMotion()) return;
    const r = ref.current.getBoundingClientRect();
    const dot = document.createElement("span");
    dot.className = "ripple";
    dot.style.left = `${e.clientX - r.left}px`;
    dot.style.top = `${e.clientY - r.top}px`;
    ref.current.appendChild(dot);
    const scale = (Math.max(r.width, r.height) / 12) * 2.4;
    gsap.fromTo(dot, { scale: 0, opacity: 1 }, { scale, opacity: 0, duration: 0.7, ease: "power2.out", onComplete: () => dot.remove() });
  };

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!href.startsWith("#")) return;
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;
    e.preventDefault();
    if (lenis && !prefersReducedMotion()) lenis.scrollTo(target, { duration: 1.2 });
    else target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
    target.focus({ preventScroll: true });
  };

  if (variant === "link") {
    return (
      <a ref={ref} href={href} data-cursor="hover" onClick={onClick} target={external ? "_blank" : undefined} rel={external ? "noopener" : undefined} className={`btn btn-link ${className}`}>
        <span className="btn-label">{label}</span>
      </a>
    );
  }

  return (
    <a
      ref={ref}
      href={href}
      data-cursor="hover"
      onPointerDown={onDown}
      onClick={onClick}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener" : undefined}
      className={`btn btn-press btn-arrowed btn-solid ${variant === "accent" ? "btn-accent" : variant === "outline" ? "btn-outline" : ""} ${className}`}
    >
      <span className="btn-text">{label}</span>
      <span className="btn-circle" aria-hidden="true">
        <span className="btn-arrow btn-arrow--out">
          <Arrow />
        </span>
        <span className="btn-arrow btn-arrow--in">
          <Arrow />
        </span>
      </span>
    </a>
  );
}

"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { useLenis } from "lenis/react";
import { prefersReducedMotion } from "@/lib/motion";

type Labels = {
  label: string;
  home: string;
  journey: string;
  howIWork: string;
  work: string;
  skills: string;
  cv: string;
  talk: string;
  openMenu: string;
  closeMenu: string;
  switchLanguage: string;
  switchLanguageLabel: string;
};

type Props = {
  labels: Labels;
  cvHref: string;
  switchHref: string;
  switchLang: string;
  /** Home page of this locale ("/en"); links fall back to it when the section isn't on this page. */
  homeHref: string;
  /** Seconds to wait before the bar enters (lets the hero sequence lead). */
  enterDelay?: number;
};

const SECTIONS = [
  // page order: About (journey) → Skills → Work → How I Work
  { id: "journey", key: "journey" },
  { id: "skills", key: "skills" },
  { id: "work", key: "work" },
  { id: "how-i-work", key: "howIWork" },
] as const;

function HomeIcon() {
  return (
    <svg width="18" height="18" className="shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 11.5 12 4l9 7.5" />
      <path d="M5.5 10v10h13V10" />
    </svg>
  );
}

/**
 * Floating glass-pill navbar. All motion is CSS (see .nav-* in globals.css): entrance, hide on
 * scroll down / show on scroll up, a highlight pill that glides to the hovered or active item,
 * and the full-screen mobile menu. No animation library.
 */
export function Navbar({ labels, cvHref, switchHref, switchLang, homeHref, enterDelay = 0 }: Props) {
  // real URLs (work from any page); on the home page the click handler scrolls smoothly instead
  const hrefFor = (id: string) => (id === "top" ? homeHref : `${homeHref}#${id}`);
  const lenis = useLenis();
  const [active, setActive] = useState<string>("top");
  const [hovered, setHovered] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);

  // Scroll-spy: highlight the section that owns the middle of the viewport.
  useEffect(() => {
    const ids = ["top", ...SECTIONS.map((s) => s.id)];
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Move the highlight pill to the hovered / active item (transform + width on one tiny element).
  const placePill = useCallback(() => {
    const nav = navRef.current;
    const pill = pillRef.current;
    if (!nav || !pill) return;
    const target = nav.querySelector<HTMLElement>(`[data-nav-id="${hovered ?? active}"]`);
    if (!target || target.offsetParent === null) {
      pill.style.opacity = "0";
      return;
    }
    pill.style.opacity = "1";
    pill.style.width = `${target.offsetWidth}px`;
    pill.style.transform = `translateX(${target.offsetLeft}px)`;
  }, [hovered, active]);
  useLayoutEffect(placePill, [placePill]);
  useEffect(() => {
    window.addEventListener("resize", placePill);
    return () => window.removeEventListener("resize", placePill);
  }, [placePill]);

  // Lock scroll + Escape to close while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const button = menuButton.current;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      button?.focus();
    };
  }, [open, lenis]);

  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    setOpen(false);
    if (!target) return;
    e.preventDefault();
    if (lenis && !prefersReducedMotion()) lenis.scrollTo(id === "top" ? 0 : target, { duration: 1.2 });
    else target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  const item = (id: string, content: ReactNode, extra = "", aria?: string) => (
    <a
      key={id}
      href={hrefFor(id)}
      data-nav-id={id}
      aria-label={aria}
      aria-current={active === id ? "true" : undefined}
      onClick={(e) => go(e, id)}
      onPointerEnter={() => setHovered(id)}
      onFocus={() => setHovered(id)}
      className={`relative z-[1] flex h-10 shrink-0 items-center rounded-full ${extra.includes("px-0") ? "" : "px-4"} font-ui text-[0.84rem] font-medium text-ink transition-colors duration-300 hover:text-accent-ink ${extra}`}
    >
      {content}
    </a>
  );

  const menuLinks = [{ id: "top", text: labels.home }, ...SECTIONS.map((s) => ({ id: s.id, text: labels[s.key] }))];

  return (
    <>
      <header
        className="nav-header absolute inset-x-0 top-4 z-50 flex justify-center px-4 lg:top-14"
        style={{ animationDelay: `${enterDelay}s` }}
      >
        <nav
          ref={navRef}
          aria-label={labels.label}
          onPointerLeave={() => setHovered(null)}
          onBlur={() => setHovered(null)}
          className="relative flex items-center gap-0.5 rounded-full border border-line bg-white/[0.88] p-1.5 shadow-[0_10px_20px_rgb(0_0_0/0.1)]"
        >
          <span ref={pillRef} aria-hidden="true" className="nav-pill" />
          {item("top", <HomeIcon />, "w-10 justify-center px-0", labels.home)}
          <div className="hidden items-center gap-0.5 lg:flex">
            {SECTIONS.map((s) => item(s.id, labels[s.key]))}
            <a
              href={cvHref}
              target="_blank"
              rel="noopener"
              onPointerEnter={() => setHovered(null)}
              className="relative z-[1] flex h-10 items-center rounded-full px-4 font-ui text-[0.84rem] font-medium text-ink transition-colors duration-300 hover:text-accent-ink"
            >
              {labels.cv}
            </a>
          </div>
          <a
            href={switchHref}
            hrefLang={switchLang}
            lang={switchLang}
            aria-label={labels.switchLanguageLabel}
            onPointerEnter={() => setHovered(null)}
            className="relative z-[1] flex h-10 min-w-10 items-center justify-center rounded-full px-3 font-ui text-[0.84rem] font-medium text-muted transition-colors duration-300 hover:text-ink"
          >
            {labels.switchLanguage}
          </a>
          <a
            href={hrefFor("contact")}
            onClick={(e) => go(e, "contact")}
            onPointerEnter={() => setHovered(null)}
            data-cursor="hover"
            className="btn btn-press btn-solid nav-talk relative z-[1] ms-1 !min-h-10 !px-[22px] !font-ui !text-[0.875rem] !font-semibold"
          >
            <span className="btn-text">{labels.talk}</span>
          </a>
          <button
            ref={menuButton}
            type="button"
            aria-label={open ? labels.closeMenu : labels.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            data-open={open ? "true" : undefined}
            className="nav-burger relative z-[1] ms-0.5 grid h-10 w-10 place-items-center rounded-full text-ink lg:hidden"
          >
            <span className="relative block h-3 w-[18px]" aria-hidden="true">
              <span className="nav-burger-line nav-burger-line--top" />
              <span className="nav-burger-line nav-burger-line--bottom" />
            </span>
          </button>
        </nav>
      </header>

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={labels.label}
        data-open={open ? "true" : undefined}
        inert={!open}
        className="nav-menu fixed inset-0 z-40 flex flex-col justify-center bg-card px-8 pt-24 pb-10 lg:hidden"
      >
        <ul className="flex flex-col gap-2">
          {menuLinks.map((l, i) => (
            <li key={l.id} className="overflow-hidden">
              <a
                href={hrefFor(l.id)}
                onClick={(e) => go(e, l.id)}
                style={{ transitionDelay: open ? `${0.15 + i * 0.06}s` : "0s" }}
                className={`nav-menu-link block py-1 font-display text-[clamp(2.2rem,10vw,3.5rem)] font-extrabold leading-tight ${active === l.id ? "text-accent" : "text-ink"}`}
              >
                {l.text}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-menu-foot mt-10 flex flex-wrap items-center gap-4 border-t border-line pt-6 text-sm">
          <a href={cvHref} target="_blank" rel="noopener" className="font-ui text-ink-2 hover:text-accent-ink">
            {labels.cv}
          </a>
        </div>
      </div>
    </>
  );
}

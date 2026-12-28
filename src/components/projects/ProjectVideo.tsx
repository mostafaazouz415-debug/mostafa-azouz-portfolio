"use client";

import { useCallback, useEffect, useRef, useState, type SyntheticEvent } from "react";
import { useLenis } from "lenis/react";

// A project's walkthrough video: a play button on the banner opens
// one full-screen player. Nothing is downloaded until it opens (no autoplay on the page itself).

const OPEN = "pd:video-open";
const openVideo = () => window.dispatchEvent(new Event(OPEN));
/** keep the banner's own click / double-click (the image viewer) from firing */
const stop = (e: SyntheticEvent) => e.stopPropagation();

function PlayIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" aria-hidden="true">
      <path d="M4 2.6v8.8a.6.6 0 0 0 .9.5l7-4.4a.6.6 0 0 0 0-1L4.9 2.1a.6.6 0 0 0-.9.5Z" fill="currentColor" />
    </svg>
  );
}

/** round play button centred on the banner */
export function VideoPlayButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="pd-play"
      aria-label={label}
      data-cursor="hover"
      onClick={(e) => {
        stop(e);
        openVideo();
      }}
      onDoubleClick={stop}
    >
      <span className="pd-play-ring" aria-hidden="true" />
      <PlayIcon size={26} />
    </button>
  );
}

export function VideoModal({ src, title, closeLabel }: { src: string; title: string; closeLabel: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN, onOpen);
    return () => window.removeEventListener(OPEN, onOpen);
  }, []);

  return open ? <Player src={src} title={title} closeLabel={closeLabel} onClose={() => setOpen(false)} /> : null;
}

function Player({ src, title, closeLabel, onClose }: { src: string; title: string; closeLabel: string; onClose: () => void }) {
  const lenis = useLenis();
  const closeBtn = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => onClose(), [onClose]);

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
    <div className="pd-viewer pd-video" role="dialog" aria-modal="true" aria-label={title} onClick={close}>
      <div className="pd-viewer-bar">
        <p className="pd-viewer-caption">{title}</p>
        <button ref={closeBtn} type="button" className="pd-viewer-close" onClick={close} data-cursor="hover">
          {closeLabel}
          <span aria-hidden="true">✕</span>
        </button>
      </div>
      <div className="pd-video-stage">
        <video
          className="pd-video-el"
          src={src}
          controls
          autoPlay
          playsInline
          preload="metadata"
          onClick={stop}
          onLoadedMetadata={(e) => {
            // size the player to the file's real proportions (16:9 until then)
            const v = e.currentTarget;
            if (!v.videoWidth || !v.videoHeight) return;
            v.style.setProperty("--ar", `${v.videoWidth} / ${v.videoHeight}`);
            v.style.setProperty("--ar-n", String(v.videoWidth));
            v.style.setProperty("--ar-d", String(v.videoHeight));
          }}
        />
      </div>
    </div>
  );
}

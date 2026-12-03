/**
 * Reduced-motion check used by the GSAP / physics code.
 * Development only: `sessionStorage.setItem("force-motion", "1")` forces full motion so animations
 * can be reviewed on a machine with Windows "Animation effects" turned off. Ignored in production.
 */
export function prefersReducedMotion(): boolean {
  if (process.env.NODE_ENV !== "production") {
    try {
      if (window.sessionStorage.getItem("force-motion") === "1") return false;
    } catch {
      /* storage blocked */
    }
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * TEMPORARY: empty chapters so scroll, the navbar scroll-spy and chapter progress can be tested
 * before the real sections are built. Each one is replaced part by part (see portfolio-planning).
 */
export function Placeholder({ id, title }: { id: string; title: string }) {
  return (
    <section id={id} tabIndex={-1} aria-label={title} className="grid min-h-[80svh] place-items-center bg-card px-6">
      <p className="font-display text-[clamp(40px,7vw,110px)] font-extrabold leading-none text-ink/[0.07] select-none">{title}</p>
    </section>
  );
}

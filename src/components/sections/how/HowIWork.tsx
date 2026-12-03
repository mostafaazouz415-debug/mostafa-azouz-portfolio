import type { CSSProperties } from "react";
import { getDictionary } from "@/i18n/dictionaries";
import { Star } from "@/components/ui/Star";
import { HowMotion } from "./HowMotion";

/**
 * Chapter: How I Work (light). Each step is a full-width row whose header sticks to the top;
 * the next step slides up over it, so the headers stack 01 → 05 while you scroll.
 * The stacking is pure CSS `position: sticky` (no scroll work in JS = smooth on any GPU).
 */
export async function HowIWork() {
  const dict = await getDictionary();
  const t = dict.howIWork;

  return (
    <HowMotion>
      <section id="how-i-work" tabIndex={-1} aria-labelledby="how-title" className="chapter chapter--light chapter--how">
        <div className="chapter-inner">
          <header className="how-head">
            <p className="eyebrow">
              <Star className="eyebrow-star" />
              {t.label}
            </p>
            <h2 id="how-title" className="how-title-main">
              {t.title}
            </h2>
          </header>

          <ol className="how-steps" style={{ "--n": t.steps.length + 1 } as CSSProperties}>
            {t.steps.map((s, i) => (
              <li key={s.title} className="how-step" style={{ "--i": i } as CSSProperties} data-step>
                <span className="how-num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="how-main">
                  <h3 className="how-title">{s.title}</h3>
                  <p className="how-tagline">
                    <span aria-hidden="true">[ </span>
                    {s.tagline}
                    <span aria-hidden="true"> ]</span>
                  </p>
                  <ul className="how-items">
                    {s.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="how-side">
                  <p className="how-desc">{s.desc}</p>
                  <div className="how-deliv">
                    <p className="how-deliv-label">{t.deliverablesLabel}</p>
                    <ul>
                      {s.deliverables.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
            {/* closing row: slides in and locks under 05 like the steps */}
            <li className="how-step how-step--ai" style={{ "--i": t.steps.length } as CSSProperties} data-step>
              <span className="how-num how-ai-mark" aria-hidden="true">
                <Star className="how-ai-star" />
              </span>
              <p className="how-ai-text">{t.ai}</p>
              <ul className="how-ai-tools" aria-label="AI">
                {t.aiTools.map((tool) => (
                  <li key={tool} lang="en" dir="ltr">
                    {tool}
                  </li>
                ))}
              </ul>
            </li>
          </ol>
        </div>
      </section>
    </HowMotion>
  );
}

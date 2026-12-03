import { getDictionary } from "@/i18n/dictionaries";
import { companies } from "@/content/projects";
import { site } from "@/content/site";
import { Star } from "@/components/ui/Star";
import { ActionLink } from "@/components/ui/ActionLink";
import { JourneyMotion } from "./JourneyMotion";

/**
 * Chapter 2 (ink, full bleed). Opens with two crossing ribbons that slice diagonally between the
 * hero and this chapter, then the "About me" statement, then the moving companies strip.
 */
export async function Journey() {
  const dict = await getDictionary();
  const t = dict.journey;
  const words = t.about.split(" ");

  const ribbonTrack = (hidden: boolean, small = false) => (
    <ul className="marquee-track" aria-hidden={hidden || undefined}>
      {/* items repeated so one track is always wider than the screen (no gap in the loop) */}
      {[...t.ribbon, ...t.ribbon].map((item, i) => (
        <li key={i} className="flex items-center gap-[var(--gap)]">
          <span className={small ? "ribbon-item-sm" : "ribbon-item"}>{item}</span>
          <Star className="ribbon-star" />
        </li>
      ))}
    </ul>
  );
  const companiesTrack = (hidden: boolean) => (
    <ul className="marquee-track" aria-hidden={hidden || undefined}>
      {[...companies, ...companies].map((c, i) => (
        <li key={i} className={`company-mark company-mark--${c.style}`} lang="en" dir="ltr">
          {c.name}
        </li>
      ))}
    </ul>
  );

  return (
    <JourneyMotion>
      <section id="journey" tabIndex={-1} aria-labelledby="journey-title" className="chapter chapter--ink" data-tone="dark">
        {/* two ribbons crossing at opposite angles over the straight edge between hero and Journey */}
        <div className="ribbons" aria-label={t.ribbon.join(", ")} role="img">
          <div className="ribbon ribbon--back" data-marquee>
            <div className="marquee">
              {ribbonTrack(true, true)}
              {ribbonTrack(true, true)}
            </div>
          </div>
          <div className="ribbon ribbon--front" data-marquee>
            <div className="marquee">
              {ribbonTrack(true)}
              {ribbonTrack(true)}
            </div>
          </div>
        </div>

        <div className="chapter-inner about">
          <h2 id="journey-title" className="eyebrow" data-eyebrow>
            <Star className="eyebrow-star" />
            {t.label}
            <span className="eyebrow-line" aria-hidden="true" />
          </h2>
          <div>
            <p className="about-text" data-reveal-text>
              {words.map((w, i) => (
                <span key={i} className="about-word">
                  {w}
                  {i < words.length - 1 ? " " : ""}
                </span>
              ))}
            </p>
            <div className="about-ctas" data-fade>
              <ActionLink href="#contact" label={t.cta} variant="accent" />
              <ActionLink href={site.cv} label={t.cv} variant="link" external />
            </div>
          </div>
        </div>

        <div className="companies">
          <p className="chapter-inner companies-label" data-fade>
            {t.companiesLabel}
          </p>
          <div className="companies-band" data-marquee>
            <div className="marquee">
              {companiesTrack(false)}
              {companiesTrack(true)}
            </div>
          </div>
        </div>
      </section>
    </JourneyMotion>
  );
}

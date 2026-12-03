import Image from "next/image";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { featuredProjects, pick, pickList, type Project } from "@/content/projects";
import { caseStudies } from "@/content/case-studies";
import { Star } from "@/components/ui/Star";
import { ActionLink } from "@/components/ui/ActionLink";
import { WorkMotion } from "./WorkMotion";

/**
 * Chapter: selected case studies in a staggered two-column grid (ink). Each card shows the
 * project's Behance cover and opens its case study; "See all" opens the projects page.
 * (Both pages are built in a later part.)
 */
export async function Work() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const t = dict.work;

  const card = (p: Project, i: number) => (
    <article key={p.slug} className="work-item" style={{ order: i + 1 }} data-work-card>
      <a href={`/${locale}/work/${p.slug}`} className="work-card" data-cursor="view" data-cursor-label={t.view}>
        <div className="work-media">
          {p.cover && (
            <Image
              src={p.cover.src}
              alt={`${pick(p.name, locale)} — ${t.coverAlt}`}
              fill
              sizes="(min-width: 900px) 44vw, 92vw"
              quality={82}
              className="work-cover"
              style={p.cover.focus ? { objectPosition: p.cover.focus } : undefined}
            />
          )}
          {/* the full case study isn't published yet */}
          {!caseStudies[p.slug] && <span className="work-soon">{t.comingSoon}</span>}
        </div>
        <h3 className="work-card-title">
          <span className="work-index" aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span>{pick(p.title, locale)}</span>
        </h3>
        <p className="work-card-summary">{pick(p.summary, locale)}</p>
        <ul className="work-tags" aria-label={pick(p.name, locale)}>
          {pickList(p.tags, locale).map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </a>
    </article>
  );

  const colA = featuredProjects.filter((_, i) => i % 2 === 0);
  const colB = featuredProjects.filter((_, i) => i % 2 === 1);

  return (
    <WorkMotion>
      <section id="work" tabIndex={-1} aria-labelledby="work-title" className="chapter chapter--work" data-tone="dark">
        <div className="chapter-inner">
          <div className="work-grid">
            <div className="work-col work-col--a" data-col="a">
              {colA.map((p) => card(p, featuredProjects.indexOf(p)))}
            </div>
            <div className="work-col work-col--b" data-col="b">
              <header className="work-head">
                <p className="eyebrow" data-eyebrow>
                  <Star className="eyebrow-star" />
                  {t.label}
                </p>
                <h2 id="work-title" className="work-title-main">
                  {t.title}
                </h2>
              </header>
              {colB.map((p) => card(p, featuredProjects.indexOf(p)))}
            </div>
          </div>
          <div className="work-more">
            <ActionLink href={`/${locale}/work`} label={t.seeAll} variant="solid" />
          </div>
        </div>
      </section>
    </WorkMotion>
  );
}

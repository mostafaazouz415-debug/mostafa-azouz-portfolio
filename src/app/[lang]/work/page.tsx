import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { allProjects, pick, pickList, projectTypes } from "@/content/projects";
import { Star } from "@/components/ui/Star";
import { ActionLink } from "@/components/ui/ActionLink";
import { ProjectsBrowser, type BrowserItem } from "@/components/projects/ProjectsBrowser";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.projects.metaTitle, description: dict.projects.metaDescription };
}

/**
 * All projects: header, a filter by product type (with counts), and the grid of case studies.
 * Cards open /[lang]/work/[slug] (detail pages come next).
 */
export default async function ProjectsPage() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const t = dict.projects;

  // "All" reads type by type (stable sort keeps the order inside each type)
  const ordered = [...allProjects].sort((a, b) => projectTypes.indexOf(a.type) - projectTypes.indexOf(b.type));
  const items: BrowserItem[] = ordered.map((p) => ({
    slug: p.slug,
    type: p.type,
    typeLabel: t.types[p.type],
    name: pick(p.name, locale),
    title: pick(p.title, locale),
    summary: pick(p.summary, locale),
    tags: pickList(p.tags, locale),
    cover: p.cover,
    href: `/${locale}/work/${p.slug}`,
  }));
  const types = projectTypes.map((id) => ({ id, label: t.types[id], count: allProjects.filter((p) => p.type === id).length }));

  return (
    <main id="main" tabIndex={-1} className="pw">
      <header className="pw-head pw-inner">
        <div className="pw-head-copy">
          <p className="eyebrow">
            <Star className="eyebrow-star" />
            {t.label}
          </p>
          <h1 className="pw-title">{t.title}</h1>
          <p className="pw-intro">{t.intro}</p>
        </div>
        <dl className="pw-stats">
          <div>
            <dt>{t.statProjects}</dt>
            <dd>{allProjects.length}</dd>
          </div>
          <div>
            <dt>{t.statTypes}</dt>
            <dd>{String(projectTypes.length).padStart(2, "0")}</dd>
          </div>
        </dl>
      </header>

      <ProjectsBrowser
        items={items}
        types={types}
        labels={{ all: t.all, filter: t.filterLabel, showing: t.showing, view: t.view }}
      />

      <section className="pw-cta" data-tone="dark" aria-labelledby="pw-cta-title">
        <div className="pw-inner pw-cta-inner">
          <div>
            <h2 id="pw-cta-title" className="pw-cta-title">
              {t.ctaTitle}
            </h2>
            <p className="pw-cta-text">{t.ctaText}</p>
          </div>
          <div className="pw-cta-actions">
            <ActionLink href={`/${locale}#contact`} label={t.cta} variant="accent" />
            <ActionLink href={`/${locale}`} label={t.back} variant="link" />
          </div>
        </div>
      </section>
    </main>
  );
}

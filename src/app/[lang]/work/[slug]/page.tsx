import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { allProjects, pick, pickList, projectTypes, type Project } from "@/content/projects";
import { getCaseStudy } from "@/content/case-studies";
import { Star } from "@/components/ui/Star";
import { ActionLink } from "@/components/ui/ActionLink";
import { VideoButton, VideoModal, VideoPlayButton } from "@/components/projects/ProjectVideo";
import { DetailReveal } from "@/components/projects/DetailReveal";

export async function generateStaticParams() {
  return allProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const p = allProjects.find((x) => x.slug === slug);
  if (!p) return {};
  const author = locale === "ar" ? "مصطفى عزوز" : "Mostafa Azouz";
  return { title: `${pick(p.title, locale)} — ${author}`, description: pick(p.summary, locale) };
}

/**
 * Project detail (from Mostafa's sketch + the reference layout):
 * type tag → title (+ case-study kind) → banner → sticky facts column | about + case-study
 * chapters with captioned slides → next project → related projects → contact CTA.
 * Projects without a case study (or under NDA) show the short version: banner + facts + about.
 * Every image opens the whole project full screen (double-click; a tap on touch screens).
 */
export default async function ProjectPage({ params }: PageProps<"/[lang]/work/[slug]">) {
  const [{ slug }, locale, dict] = await Promise.all([params, getLocale(), getDictionary()]);
  const t = dict.projects;
  const d = t.detail;
  const project = allProjects.find((p) => p.slug === slug);
  if (!project) notFound();
  const cs = getCaseStudy(slug, locale);

  const ordered = [...allProjects].sort((a, b) => projectTypes.indexOf(a.type) - projectTypes.indexOf(b.type));
  const idx = ordered.findIndex((p) => p.slug === slug);
  const next = ordered[(idx + 1) % ordered.length];
  const sameType = ordered.filter((p) => p.type === project.type && p.slug !== slug);
  const related = [...sameType, ...ordered.filter((p) => p.type !== project.type)].slice(0, 3);

  const title = pick(project.title, locale).split(/ — | \| /)[0];
  const banner = cs?.banner ?? (project.cover ? { src: project.cover.src, width: project.cover.width, height: project.cover.height, caption: pick(project.name, locale) } : null);

  const facts: { label: string; value: string | string[]; wide?: boolean }[] = cs
    ? [
        { label: d.facts.brand, value: cs.brand },
        { label: d.facts.role, value: cs.role },
        { label: d.facts.industry, value: cs.industry },
        { label: d.facts.platforms, value: cs.platforms },
        { label: d.facts.services, value: cs.services, wide: true },
      ]
    : [
        { label: d.facts.brand, value: pick(project.name, locale) },
        { label: d.facts.type, value: t.types[project.type] },
        { label: d.facts.focus, value: pickList(project.tags, locale), wide: true },
      ];
  const hint = { "data-hint": d.hint, "data-hint-touch": d.hintTouch };

  return (
    <main id="main" tabIndex={-1} className="pd">
      <DetailReveal labels={{ close: d.close, viewer: d.viewerLabel }}>
        {/* ---------- title ---------- */}
        <header className="pd-head pw-inner">
          <a href={`/${locale}/work?type=${project.type}`} className="pd-tag" data-cursor="hover">
            <Star className="pd-tag-star" />
            {t.types[project.type]}
          </a>
          <div className="pd-title-row">
            <h1 className="pd-title">{title}</h1>
            {cs?.kind && <span className="pd-kind">{cs.kind}</span>}
          </div>
          {cs && <p className="pd-tagline">{cs.tagline}</p>}
        </header>

        {/* ---------- banner ---------- */}
        <div className="pd-banner pw-inner" data-reveal>
          <div className="pd-banner-frame" {...(banner ? hint : {})}>
            {banner ? (
              <>
                <Image src={banner.src} alt={banner.caption} width={banner.width} height={banner.height} sizes="(min-width: 1440px) 1300px, 92vw" quality={85} preload />
                {cs?.links?.video && <VideoPlayButton label={d.playVideo} />}
              </>
            ) : (
              <div className="pw-ph pd-banner-ph" aria-hidden="true">
                <span className="pw-ph-type">{t.types[project.type]}</span>
                <span className="pw-ph-name">{pick(project.name, locale)}</span>
              </div>
            )}
          </div>
        </div>

        {/* ---------- facts | story ---------- */}
        <div className="pd-body pw-inner">
          <aside className="pd-facts">
            <div className="pd-facts-inner" data-reveal>
              <dl className="pd-dl">
                {facts.map((f) => (
                  <div key={f.label} className={`pd-row${f.wide ? " pd-row--wide" : ""}`}>
                    <dt>{f.label}</dt>
                    <dd>
                      {Array.isArray(f.value) ? (
                        <ul className="pd-chips">
                          {f.value.map((v) => (
                            <li key={v}>{v}</li>
                          ))}
                        </ul>
                      ) : (
                        f.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="pd-actions">
                {cs?.links?.live && <ActionLink href={cs.links.live} label={d.live} variant="solid" external />}
                {/* next to a live site, Behance steps back to an outline button */}
                {cs?.links?.behance && <ActionLink href={cs.links.behance} label={d.behance} variant={cs.links.live ? "outline" : "solid"} external />}
                {cs?.links?.video && <VideoButton label={d.video} />}
                <ActionLink href={`/${locale}/work`} label={d.allProjects} variant="link" />
              </div>
            </div>
          </aside>

          <article className="pd-story">
            <section className="pd-about" data-reveal aria-labelledby="pd-about-title">
              <p id="pd-about-title" className="pd-label">
                {d.about}
              </p>
              {(cs?.about ?? [pick(project.summary, locale)]).map((para) => (
                <p key={para.slice(0, 24)} className="pd-about-text">
                  {para}
                </p>
              ))}
              {!cs && <p className="pd-note">{d.comingSoon}</p>}
            </section>

            {cs?.sections.map((s) => (
              <section key={s.label} className="pd-section" aria-labelledby={`pd-${s.label}`}>
                <header className="pd-section-head" data-reveal>
                  <p className="pd-label">
                    <span className="pd-label-num">{s.label}</span> {d.chapter}
                  </p>
                  <h2 id={`pd-${s.label}`} className="pd-section-title">
                    {s.title}
                  </h2>
                  {s.intro && <p className="pd-section-intro">{s.intro}</p>}
                </header>
                {s.seamless ? (
                  <figure className="pd-figure" data-reveal>
                    <div className="pd-figure-frame pd-figure-frame--long" {...hint}>
                      {s.images.map((img) => (
                        <Image key={img.src} src={img.src} alt={img.caption} width={img.width} height={img.height} sizes="(min-width: 1200px) 860px, 92vw" quality={82} />
                      ))}
                    </div>
                    <figcaption>{s.images[0]?.caption}</figcaption>
                  </figure>
                ) : (
                  s.images.map((img) => (
                    <figure key={img.src} className="pd-figure" data-reveal>
                      <div className="pd-figure-frame" {...hint}>
                        <Image src={img.src} alt={img.caption} width={img.width} height={img.height} sizes="(min-width: 1200px) 860px, 92vw" quality={82} />
                      </div>
                      <figcaption>{img.caption}</figcaption>
                    </figure>
                  ))
                )}
              </section>
            ))}
          </article>
        </div>

        {/* ---------- next project ---------- */}
        <a href={`/${locale}/work/${next.slug}`} className="pd-next pw-inner" data-cursor="hover" data-reveal>
          <span className="pd-label">{d.next}</span>
          <span className="pd-next-title">
            <span>{pick(next.title, locale)}</span>
            <span className="pd-next-arrow" aria-hidden="true">
              →
            </span>
          </span>
        </a>

        {/* ---------- related ---------- */}
        <section className="pd-related" aria-labelledby="pd-related-title">
          <div className="pw-inner">
            <h2 id="pd-related-title" className="pd-related-title" data-reveal>
              {d.related}
            </h2>
          </div>
          <ul className="pw-grid pw-inner pd-related-grid">
            {related.map((p: Project) => (
              <li key={p.slug} className="pw-card">
                <a href={`/${locale}/work/${p.slug}`} className="pw-link" data-cursor="view" data-cursor-label={t.view}>
                  <div className="pw-media">
                    {p.cover ? (
                      <Image src={p.cover.src} alt="" fill sizes="(min-width: 1200px) 30vw, (min-width: 700px) 46vw, 92vw" quality={78} className="pw-cover" style={p.cover.focus ? { objectPosition: p.cover.focus } : undefined} />
                    ) : (
                      <div className="pw-ph" aria-hidden="true">
                        <span className="pw-ph-type">{t.types[p.type]}</span>
                        <span className="pw-ph-name">{pick(p.name, locale)}</span>
                      </div>
                    )}
                  </div>
                  <p className="pw-type">{t.types[p.type]}</p>
                  <h3 className="pw-card-title">
                    <span>{pick(p.title, locale)}</span>
                  </h3>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- contact ---------- */}
        <section className="pw-cta" data-tone="dark" aria-labelledby="pd-cta-title">
          <div className="pw-inner pw-cta-inner">
            <div>
              <h2 id="pd-cta-title" className="pw-cta-title">
                {t.ctaTitle}
              </h2>
              <p className="pw-cta-text">{t.ctaText}</p>
            </div>
            <div className="pw-cta-actions">
              <ActionLink href={`/${locale}#contact`} label={t.cta} variant="accent" />
              <ActionLink href={`/${locale}/work`} label={d.allProjects} variant="link" />
            </div>
          </div>
        </section>
      </DetailReveal>
      {cs?.links?.video && <VideoModal src={cs.links.video} title={title} closeLabel={d.close} />}
    </main>
  );
}

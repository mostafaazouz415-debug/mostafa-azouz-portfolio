import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { skills } from "@/content/skills";
import { Star } from "@/components/ui/Star";
import { SkillsPhysics } from "./SkillsPhysics";

/** Chapter: skills & tools from the CV, dropped into a light "box" with physics. */
export async function Skills() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const t = dict.skills;
  const pills = skills.map((s) => ({ label: s.label[locale], kind: s.kind, size: s.size ?? ("md" as const) }));

  return (
    <section id="skills" tabIndex={-1} aria-labelledby="skills-title" className="chapter chapter--light chapter--skills">
      <div className="chapter-inner">
        <header className="skills-head">
          <p className="eyebrow">
            <Star className="eyebrow-star" />
            {t.label}
          </p>
          <h2 id="skills-title" className="skills-title">
            {t.title}
          </h2>
        </header>
        <SkillsPhysics pills={pills} hint={t.hint} />
      </div>
    </section>
  );
}

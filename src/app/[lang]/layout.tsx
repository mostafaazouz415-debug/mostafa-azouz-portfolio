import type { Metadata } from "next";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Navbar } from "@/components/ui/Navbar";
import { ChapterProgress } from "@/components/ui/ChapterProgress";
import { Cursor } from "@/components/ui/Cursor";
import { Intro, introGateScript } from "@/components/sections/intro/Intro";

const CHAPTER_IDS = ["top", "journey", "skills", "work", "how-i-work", "contact"] as const;
import { HERO_LAND_AT } from "@/components/sections/hero/timing";
import { site } from "@/content/site";
import { locales, localeDirection } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { fontVariables } from "../fonts";
import "../globals.css";

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])),
    },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();
  const dict = await getDictionary();
  const other = locales.find((l) => l !== locale)!;

  return (
    <html lang={locale} dir={localeDirection[locale]} className={`${fontVariables} h-full`} suppressHydrationWarning>
      {/* Browser extensions (e.g. ColorZilla's cz-shortcut-listen) add attributes to <body> before React loads. */}
      <body className="min-h-full" suppressHydrationWarning>
        {/* decides before first paint whether the intro plays (once per session) */}
        <script dangerouslySetInnerHTML={{ __html: introGateScript }} />
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-ink px-4 py-2 font-ui text-card focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
        >
          {dict.a11y.skipToContent}
        </a>
        <SmoothScroll>
          <Navbar
            labels={dict.nav}
            cvHref={site.cv}
            switchHref={`/${other}`}
            switchLang={other}
            homeHref={`/${locale}`}
            enterDelay={HERO_LAND_AT}
          />
          <ChapterProgress
            ids={CHAPTER_IDS}
            labels={dict.chapters.items}
            label={dict.chapters.label}
            enterDelay={HERO_LAND_AT + 0.3}
          />
          <Intro copy={dict.intro} />
          {children}
          <Cursor />
        </SmoothScroll>
      </body>
    </html>
  );
}

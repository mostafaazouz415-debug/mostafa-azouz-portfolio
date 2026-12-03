import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localeDirection } from "@/i18n/config";
import { site } from "@/content/site";
import { HeroClient } from "./HeroClient";

export async function Hero() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  return <HeroClient copy={dict.hero} rtl={localeDirection[locale] === "rtl"} photo={site.heroPhoto} />;
}

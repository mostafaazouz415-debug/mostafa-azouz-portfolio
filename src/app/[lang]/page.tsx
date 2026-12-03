import { Hero } from "@/components/sections/hero/Hero";
import { Journey } from "@/components/sections/journey/Journey";
import { Skills } from "@/components/sections/skills/Skills";
import { Work } from "@/components/sections/work/Work";
import { HowIWork } from "@/components/sections/how/HowIWork";
import { Contact } from "@/components/sections/contact/Contact";

// Rhythm: Hero (light) → About (dark) → Skills (light) → Projects (dark) → How I Work (light) → Contact (dark)
export default async function HomePage() {
  return (
    <main id="main" tabIndex={-1}>
      <Hero />
      <Journey />
      <Skills />
      <Work />
      <HowIWork />
      <Contact />
    </main>
  );
}

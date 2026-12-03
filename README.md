# Mostafa Azouz — Portfolio

**Live:** [mostafa-azouz.vercel.app](https://mostafa-azouz.vercel.app)

The portfolio of Mostafa Azouz, Senior Product Designer (UI/UX). Designed in Figma and built end to end as a Design Engineer with AI-assisted development (Claude Code).

## Highlights

- **Case studies, not just screens.** Research, personas, user flows, information architecture and design systems for iGate Accelerator, BROKER Real Estate, Fast Cash, dubizzle, Siwaar, Medical Healthcare, SmartNet, Lottomatica and more.
- **Fully bilingual.** English and Arabic with a true right-to-left layout (`/en`, `/ar`), not a translated copy.
- **Motion with purpose.** A cinematic intro with sound made entirely in code (Web Audio API), a physics-based skills section (matter-js) you can tap to play with, and scroll-driven chapters (GSAP + Lenis).
- **Built for reading work.** Every case-study image opens the whole project full screen (double-click, or one tap on mobile).
- **Fast on modest hardware.** Transform/opacity-only animation, lazy-loaded WebP images, static generation for every page.

## Tech

Next.js 16 (App Router, static generation) · React 19 · TypeScript · Tailwind CSS 4 · GSAP · Lenis · matter-js · Web Audio API · deployed on Vercel.

## Structure

```
src/app/[lang]/            pages: home, /work (all projects), /work/[slug] (case studies)
src/components/sections/   home chapters: intro, hero, journey, skills, work, how I work, contact
src/components/projects/   projects browser, case-study page motion and full-screen viewer
src/content/               projects, case studies (EN + AR), skills, site info
src/i18n/dictionaries/     UI copy in English and Arabic
public/images/work/        optimised case-study images
```

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

---

© Mostafa Azouz. Case-study content and images belong to their respective projects and are shown for portfolio purposes.

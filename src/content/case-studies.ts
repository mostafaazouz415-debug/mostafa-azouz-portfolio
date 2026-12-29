// Project detail pages (/[lang]/work/[slug]). A project with a case study shows the full story;
// any other project falls back to the short version (cover + about), as agreed for NDA work.
// Copy comes from Mostafa's own case-study slides. Arabic lives in case-studies.ar.ts;
// read a case study through `getCaseStudy(slug, locale)`.
import type { Locale } from "@/i18n/config";
import { caseStudiesAr } from "./case-studies.ar";

export type CaseImage = { src: string; width: number; height: number; caption: string };

export type CaseSection = {
  label: string;
  title: string;
  intro?: string;
  /** one long design cut into slices: shown stacked with no gaps, as a single image */
  seamless?: boolean;
  images: CaseImage[];
};

export type CaseStudy = {
  /** small label written next to the title, e.g. "UX Case Study" — only for real case studies */
  kind?: string;
  tagline: string;
  banner: CaseImage;
  brand: string;
  industry: string;
  platforms: string;
  services: string[];
  role: string;
  about: string[];
  /** video: an mp4 in /public, opened from a play button on the banner */
  links?: { behance?: string; live?: string; video?: string };
  sections: CaseSection[];
};

const ux = (file: string, width: number, height: number, caption: string): CaseImage => ({
  src: `/images/work/igate-accelerator/ux/${file}.webp`,
  width,
  height,
  caption,
});

const ui = (file: string, width: number, height: number, caption: string): CaseImage => ({
  src: `/images/work/igate-accelerator/ui/${file}.webp`,
  width,
  height,
  caption,
});

/** a part of a long Figma page, cut into 2000×2200 slices (the last one shorter) */
const fastCashPart = (part: number, count: number, lastHeight: number, caption: string, firstHeight = 2200): CaseImage[] =>
  Array.from({ length: count }, (_, i) => ({
    src: `/images/work/fast-cash/part-${part}-${String(i + 1).padStart(2, "0")}.webp`,
    width: 2000,
    height: i === count - 1 ? lastHeight : i === 0 ? firstHeight : 2200,
    caption,
  }));

const dz = (n: string, width: number, height: number, caption: string): CaseImage => ({
  src: `/images/work/dubizzle/${n}.webp`,
  width,
  height,
  caption,
});

const db = (n: string, height: number, caption: string, width = 2000): CaseImage => ({
  src: `/images/work/deal-broker/${n}.webp`,
  width,
  height,
  caption,
});

const fn = (n: string, height: number, caption: string): CaseImage => ({
  src: `/images/work/fanni/${n}.webp`,
  width: 2000,
  height,
  caption,
});

const sw = (n: string, height: number, caption: string): CaseImage => ({
  src: `/images/work/siwaar/${n}.webp`,
  width: 2000,
  height,
  caption,
});

const sn = (n: string, height: number, caption: string): CaseImage => ({
  src: `/images/work/smartnet/${n}.webp`,
  width: 2000,
  height,
  caption,
});

const sd = (n: string, height: number, caption: string): CaseImage => ({
  src: `/images/work/sales-dashboard/${n}.webp`,
  width: 2000,
  height,
  caption,
});

const md = (n: string, height: number, caption: string): CaseImage => ({
  src: `/images/work/medical/${n}.webp`,
  width: 1920,
  height,
  caption,
});

const lt = (n: string, height: number, caption: string): CaseImage => ({
  src: `/images/work/lottomatica-hr/${n}.webp`,
  width: 2000,
  height,
  caption,
});

const iq = (n: string, height: number, caption: string, width = 1920): CaseImage => ({
  src: `/images/work/itqan-al-quran/${n}.webp`,
  width,
  height,
  caption,
});

export const caseStudies: Record<string, CaseStudy> = {
  "itqan-al-quran": {
    kind: "UI/UX Case Study",
    tagline: "A daily companion for recitation, memorization and worship.",
    banner: iq("01-cover", 1125, "Itqan Al-Quran — case study cover"),
    brand: "Itqan Al-Quran",
    industry: "Faith & education · Quran learning",
    platforms: "Website · Arabic & English",
    services: ["UX Research", "Competitor Analysis", "User Persona", "Information Architecture", "User Flow", "UI Design", "Design System"],
    role: "Product Designer",
    links: { behance: "https://www.behance.net/gallery/260024911/Itqan-Al-Quran-Islamic-Website-UXUI-Case-Study" },
    about: [
      "A companion website for the Itqan app that also serves visitors directly — with prayer times, Islamic articles and daily adhkar — while guiding them from discovery to download. Its audience is Quran readers, beginners and families.",
      "Readers struggle to track recitation and memorization, to find a reciter that helps them focus, and to stay focused through ads, paywalls and tools scattered across apps. Itqan brings the essential tools into one calm, ad-free place: flashcards for memorization, a choice of reciters, and goals that encourage consistency.",
    ],
    sections: [
      {
        label: "01",
        title: "Overview",
        intro: "The brand, the project, the problem it solves and a four-phase design-thinking process.",
        images: [
          iq("02-logo", 960, "Logo"),
          iq("03-overview", 1790, "Overview"),
          iq("04-problem-solution", 1500, "Problem & solution"),
          iq("05-design-process", 1918, "Design process & timeline — empathize, define, ideate, design"),
        ],
      },
      {
        label: "02",
        title: "Research",
        intro: "How the leading Quran apps compare, and who the reader is — backed by research and interviews with real users.",
        images: [
          iq("06-competitor-analysis", 1628, "Competitor analysis — feature comparison"),
          iq("07-user-persona", 3428, "User persona & key insights"),
        ],
      },
      {
        label: "03",
        title: "Structure & flow",
        intro: "Eight sections that bring worship tools, content and the app download into one structure, and the journey from a first visit to a daily habit.",
        images: [
          iq("08-website-mockup-tablet", 1440, "The website on tablet"),
          iq("09-information-architecture", 1847, "Information architecture"),
          iq("10-user-flow", 3785, "User flow — core journey"),
        ],
      },
      {
        label: "04",
        title: "Visual design",
        intro: "A calm visual language inspired by Islamic identity, and every key page of the website.",
        images: [
          iq("11-brand-identity", 1504, "Brand identity"),
          iq("12-typography-color", 2651, "Typography & colour"),
          iq("13-home-showcase", 2300, "Home page showcase"),
          iq("14-key-screens", 4096, "Key screens — page by page", 1775),
          iq("15-thank-you", 1847, "Thank you"),
        ],
      },
    ],
  },
  "earth-track-orders": {
    tagline: "Every order, tracked in real time.",
    banner: { src: "/images/work/earth-track-orders/01.webp", width: 2000, height: 1422, caption: "EARTH2.0 — Track Order screen" },
    brand: "EARTH2.0",
    industry: "Logistics · Order delivery",
    platforms: "Web dashboard",
    services: ["Dashboard UI", "Data visualisation", "Visual design"],
    role: "UI Designer",
    about: [
      "A Track Order screen for EARTH2.0 that shows where an order is right now: the vehicle, the distance and percentage covered, weight and height, where it came from and where it's going.",
      "The route switches between a linear view and a map view, with the driver's name and a call button on the van and the next stop ahead. Below it, recent orders show each customer, the product and when it's due.",
    ],
    sections: [],
  },
  "sign-up": {
    tagline: "A first step that feels easy.",
    banner: { src: "/images/work/sign-up/01.webp", width: 2000, height: 1422, caption: "Camping — Create Account screen" },
    brand: "Camping",
    industry: "Travel · Camping",
    platforms: "Website",
    services: ["UI Design", "Visual design", "Illustration art direction"],
    role: "UI Designer",
    about: [
      "A Create Account screen for a camping brand: a warm illustrated lighthouse on one side and a short, calm form on the other.",
      "Visitors can sign up with Google or Facebook in one click, or with just a name, email and password. The password can be shown or hidden, the language can be changed, and a returning visitor is one link away from logging in.",
    ],
    sections: [],
  },
  "lottomatica-hr": {
    tagline: "People, teams and projects — one clear HR dashboard.",
    banner: lt("01-slide-16-9-6", 1120, "Lottomatica HR dashboard — cover"),
    brand: "Lottomatica",
    industry: "HR · People management",
    platforms: "Web dashboard",
    services: ["Logo", "Grid System", "Components", "Dashboard UI", "Iconography", "Typography"],
    role: "UX/UI Designer",
    about: [
      "An HR dashboard for Lottomatica that puts the whole team on one screen: every person's card with their role and progress, filters by department and status, projects and their numbers, and a quick path to an internal message.",
      "I designed the logo, a grid that keeps the layout consistent, a set of reusable components and icons, and a Roboto type scale — then brought them together in a clean, light People dashboard.",
    ],
    sections: [
      {
        label: "01",
        title: "In context",
        intro: "The dashboard where it will be used — on a team's desk and on a laptop.",
        images: [lt("02-slide-16-9-7", 1120, "The dashboard in use"), lt("03-slide-16-9-8", 1120, "On a laptop")],
      },
      {
        label: "02",
        title: "Foundations",
        intro: "The logo, the grid system and the components every screen is built from.",
        images: [lt("04-slide-16-9-9", 911, "Logo"), lt("05-frame-34247", 1232, "Grid system"), lt("06-slide-4-3-8", 1536, "Components")],
      },
      {
        label: "03",
        title: "The dashboard",
        intro: "The People dashboard, its icons and Roboto type scale, and a closer look at the cards.",
        images: [
          lt("07-group-1152", 1452, "People dashboard"),
          lt("08-slide-4-3-12", 408, "Icons"),
          lt("09-font", 797, "Font style — Roboto"),
          lt("10-slide-16-9-10", 2671, "A closer look — and thank you"),
        ],
      },
    ],
  },
  medical: {
    tagline: "Booking a doctor, without the waiting room.",
    banner: md("01", 1080, "Medical Healthcare landing page — cover"),
    brand: "Medical Healthcare",
    industry: "HealthTech · Online healthcare",
    platforms: "Landing page · desktop & mobile",
    services: ["Product Overview", "Style Guide", "Components", "Grid System", "Landing Page", "Responsive Design"],
    role: "UX/UI Designer",
    links: { behance: "https://www.behance.net/gallery/187405535/Medical-Healthcare" },
    about: [
      "An online healthcare platform built for patients and medical teams alike: it makes booking an appointment easy and improves how patients and doctors talk to each other — technology in the service of better care.",
      "The landing page brings the platform's features forward — easy online booking, choosing a doctor by detailed profile, managing a personal health record, sending feedback and following a case online — and the benefits behind them: a smoother patient experience, lighter admin work and clearer medical communication.",
    ],
    sections: [
      {
        label: "01",
        title: "Overview",
        intro: "What the platform is for, its features, and the benefits for patients and the medical team.",
        images: [md("02", 1080, "Product overview"), md("03", 1080, "Platform features & benefits")],
      },
      {
        label: "02",
        title: "Design system",
        intro: "A style guide built on Poppins and a calm blue-and-orange palette, reusable components, and the grid for desktop and mobile.",
        images: [
          md("04", 2324, "Style guide — Poppins & colour"),
          md("05", 2405, "Components"),
          md("06", 1981, "Grid system — 12 columns on desktop, 4 on mobile"),
        ],
      },
      {
        label: "03",
        title: "The landing page",
        intro: "The full landing page on desktop and mobile — from the first promise to booking an appointment.",
        images: [md("07", 7210, "Desktop & mobile"), md("08", 9888, "The full landing page"), md("09", 1116, "Thank you so much")],
      },
    ],
  },
  "sales-dashboard": {
    tagline: "Sales performance at a glance — in a light theme and a night theme.",
    banner: sd("01-slide-16-9-1", 1125, "Sales management dashboard — cover"),
    brand: "Sales Management Dashboard",
    industry: "Sales · E-commerce operations",
    platforms: "Web dashboard · light & night themes",
    services: ["Colour", "Typography", "Dashboard UI", "Data Visualisation", "Light & Dark Themes"],
    role: "UX/UI Designer",
    about: [
      "A sales management dashboard that puts the numbers a team checks every day on one screen: customers, revenue, profit and invoices, invoice statistics, sales analytics over time and the most recent invoices with their status.",
      "Built on Inter and a calm palette of primary, secondary and text colours, the dashboard is designed in two themes — light and night — so it stays comfortable to read at any hour.",
    ],
    sections: [
      {
        label: "01",
        title: "Colour & typography",
        intro: "Primary, secondary and text colours, with Inter in five sizes and three weights.",
        images: [sd("02-slide-16-9-2", 1125, "Colour & typography — Inter")],
      },
      {
        label: "02",
        title: "Light & night",
        intro: "The same dashboard in a light theme and a night theme.",
        images: [
          sd("03-slide-16-9-3", 1558, "Light theme"),
          sd("04-slide-16-9-4", 1644, "Night theme"),
          sd("05-slide-16-9-5", 2682, "Thank you"),
        ],
      },
    ],
  },
  smartnet: {
    tagline: "A simple, clean dashboard for spotting security risks at a glance.",
    banner: sn("01-slide-4-3-4", 1477, "SmartNet dashboard — cover"),
    brand: "SmartNet",
    industry: "Cybersecurity · Data protection",
    platforms: "Web dashboard",
    services: ["Logo", "Iconography", "Typography", "Colour", "Components", "Grid System", "Dashboard UI"],
    role: "UX/UI Designer",
    about: [
      "SmartNet is a security dashboard that puts risk in plain sight: high-risk events, risky activities, high-risk users and devices with issues, files over time, and the environment settings that keep the team informed.",
      "I designed it as a simple, clean and UX-friendly interface — from the logo, icons, type and colour to a component set and a grid (a 240px sidebar beside a 12-column, 1200px layout with 24px gutters) that keeps every screen consistent.",
    ],
    sections: [
      {
        label: "01",
        title: "Brand & foundations",
        intro: "The logo, the icon set, Open Sans type styles and a purple-to-blue colour palette.",
        images: [
          sn("02-slide-4-3-3", 1008, "Logo"),
          sn("03-slide-4-3-2", 928, "Icons"),
          sn("04-font", 1500, "Font style — Open Sans"),
          sn("05-colour", 1990, "Colour"),
        ],
      },
      {
        label: "02",
        title: "Components & grid",
        intro: "Reusable cards, charts and controls, laid out on one grid for consistency.",
        images: [
          sn("06-slide-4-3-1", 2885, "Components"),
          sn("07-slide-4-3-6", 1742, "Grid system — 240px sidebar, 12 columns, 24px gutters"),
        ],
      },
      {
        label: "03",
        title: "The dashboard",
        intro: "The full dashboard, and a closer look at its cards, reports and navigation.",
        images: [
          sn("08-dashboard", 1572, "Dashboard"),
          sn("09-pezinttion", 1500, "A closer look — cards, reports and navigation"),
          sn("10-slide-4-3-5", 1471, "Thank you for your time"),
        ],
      },
    ],
  },
  siwaar: {
    kind: "UI/UX Case Study",
    tagline: "A clearer path from discovering a service to requesting it.",
    banner: sw("01", 1125, "Siwaar digital marketing website — cover"),
    brand: "Siwaar",
    industry: "Digital marketing agency · Saudi Arabia",
    platforms: "Website & landing page (Arabic, RTL)",
    services: ["UX Redesign", "User Journey", "CTA Optimisation", "Logo & Brand", "Typography & Colour", "Website Design", "Landing Page"],
    role: "UI/UX Designer",
    links: { behance: "https://www.behance.net/gallery/254376127/Sewar-Digital-Marketing-Website" },
    about: [
      "Siwaar needed a clearer digital experience — one that helps visitors understand its services, explore the company's work and move easily toward requesting a service. The website also had to reflect its Saudi identity better and remove the friction that was costing conversions.",
      "I redesigned the website to simplify the user journey, clarify the services, showcase the work and reflect that Saudi identity — and optimised the key CTAs so the path from discovering a service, to understanding its value, to deciding and requesting it, feels seamless.",
    ],
    sections: [
      {
        label: "01",
        title: "The challenge",
        intro: "A business without marketing is like hiding your light under a bushel — the problem Siwaar's website had to solve, and how.",
        images: [sw("02", 2966, "About — problem & solution")],
      },
      {
        label: "02",
        title: "Brand identity",
        intro: "The logo, and a type and colour palette built on the Cairo Arabic font for a clean, modern interface.",
        images: [sw("03", 2948, "Logo & brand"), sw("04", 2811, "Typography & colour — Cairo Arabic font")],
      },
      {
        label: "03",
        title: "The website",
        intro: "The full Arabic, right-to-left website and a landing page built to turn visitors into service requests.",
        images: [sw("05", 2685, "The website"), sw("06", 7195, "Landing page"), sw("07", 1877, "Great products happen where business goals meet user needs")],
      },
    ],
  },
  fanni: {
    kind: "UI/UX Case Study",
    tagline: "Keeping every property running, from the first booking to the finished visit.",
    banner: fn("01-cover", 1600, "Fanni Business — UI/UX case study cover"),
    brand: "Fanni Business",
    industry: "Property maintenance services · Saudi Arabia",
    platforms: "B2B web app (Arabic / English)",
    services: ["UX Research", "Competitor Analysis", "User Personas", "Information Architecture", "User Flows", "Wireframes", "UI Design", "Design System"],
    role: "Product Designer",
    links: {
      live: "https://business.fanni.sa/",
      behance: "https://www.behance.net/gallery/260546913/Fanni-Business-B2B-SaaS-Dashboard-UXUI-Case-Study",
      video: "/videos/fanni-business-walkthrough.mp4",
    },
    about: [
      "Fanni began as a Saudi home-maintenance service for individuals, then moved into B2B with Fanni Business. I designed the web app that lets companies book maintenance across all their properties and units, manage their teams with spending approvals, and pay from one shared wallet.",
      "Property managers and residential compounds were booking through Fanni's consumer app, one job at a time — with scattered requests, clashing schedules and unpredictable costs. Fanni Business gives them one platform, an annual subscription with a loaded wallet, and the live status and cost of every project and building.",
    ],
    sections: [
      {
        label: "01",
        title: "The challenge",
        intro: "A smart B2B platform that simplifies maintenance booking for property owners and teams, paid from one wallet.",
        images: [
          fn("02-overview-v3", 1423, "Overview — a smart B2B platform for maintenance booking"),
          fn("03-problem-solution", 1461, "Problem & solution — from B2C to B2B"),
          fn("04-product-at-a-glance", 1458, "The product at a glance — booking, properties, team approvals and one wallet"),
        ],
      },
      {
        label: "02",
        title: "Process",
        intro: "Design thinking in four phases, from the first brief to developer handoff.",
        images: [
          fn("05-design-process-b", 1292, "Design process — empathize, define, ideate, design"),
          fn("06-project-timeline", 1189, "Project timeline — four steps that shaped Fanni Business"),
        ],
      },
      {
        label: "03",
        title: "Research",
        intro: "What each role needs, what people value and complain about, the competition, and the manager we design for.",
        images: [
          fn("07-what-each-role-needs", 1208, "What each role needs from us"),
          fn("08-research-analysis", 1397, "Research analysis — what people value, and what they complain about"),
          fn("09-competitor-analysis", 1643, "Competitor analysis — who is strong, and what is still missing"),
          fn("10-persona", 1679, "User persona — one manager running maintenance across many compounds"),
          fn("11-problem-how-might-we", 1708, "Problem statement & how might we"),
        ],
      },
      {
        label: "04",
        title: "Structure & flows",
        intro: "How the platform is organised, and the path a manager takes from signing in to a placed order.",
        images: [
          fn("12-information-architecture", 1848, "Information architecture — from signing in to every area a manager uses"),
          fn("13-mockup-tablet-ad-reports", 1733, "You run the property. Fanni runs the maintenance."),
          fn("14-user-flow", 1747, "User flow — from signing in to a placed order"),
          fn("15-wireframes", 1563, "Wireframes — every key screen, first as a wireframe"),
        ],
      },
      {
        label: "05",
        title: "Design system",
        intro: "One set of colours, type, components and icons that keeps every screen consistent.",
        images: [
          fn("16-design-system-color-typography", 2250, "Color & typography — Readex Pro"),
          fn("17-components", 3445, "Components"),
          fn("18-icons-services", 1197, "Icons & services — one icon style for every maintenance service"),
        ],
      },
      {
        label: "06",
        title: "Key screens",
        intro: "One screen for spend, visits and every order, and an order flow that books many services at once.",
        images: [
          fn("19-dashboard", 2560, "Dashboard — spend, visits and every order across all properties"),
          fn("20-order-flow-service-type", 2000, "Order flow — many services in one order, each with its price per unit"),
          fn("21-mockup-fanni-team-big-laptop", 1575, "The Fanni team, at your service"),
          fn("22-other-screens", 2292, "Other screens"),
          fn("23-thank-you-v2", 1563, "Thank you for watching"),
        ],
      },
    ],
  },
  "deal-broker": {
    kind: "UI/UX Case Study",
    tagline: "A smarter way to search, verify and close real-estate deals.",
    banner: db("01-cover", 1159, "BROKER real estate — UI/UX case study cover"),
    brand: "BROKER Real Estate",
    industry: "PropTech · Real estate, Saudi Arabia",
    platforms: "Website & mobile app (Arabic / English)",
    services: ["User Research", "Competitor Analysis", "User Personas", "Information Architecture", "User Flows", "Wireframing", "Visual Design", "Web & App Delivery"],
    role: "UI/UX Designer & Design Engineer",
    links: { behance: "https://www.behance.net/gallery/259413603/BROKER-Real-Estate-Platform-UIUX-Case-Study", video: "/videos/broker-darek-story.mp4" },
    about: [
      "BROKER is built for the pace and trust the Gulf property market demands. It brings listings, map-based discovery, custom property requests and legal authentication into a single, seamless platform.",
      "Gulf real estate was fragmented and traditional. With BROKER, a buyer just submits a request, and the platform manages the search, verification and budget matching — all in one trusted place.",
      "BROKER was designed in 2020. In 2026, Darek was added on top of it: an AI real-estate assistant that lets buyers search, raise requests and track them in one chat, on web and mobile.",
    ],
    sections: [
      {
        label: "01",
        title: "The challenge",
        intro: "What BROKER is about, the process behind it, and how scattered listings become trusted deals.",
        images: [
          db("02-about", 1903, "What is BROKER about?"),
          db("03-design-process", 1653, "Design process — research, information architecture, wireframing, visual design, delivery"),
          db("04-problem-and-solution-option-2", 2207, "Problem & solution — turning scattered listings into trusted deals"),
        ],
      },
      {
        label: "02",
        title: "Research",
        intro: "Understanding real users and where BROKER should stand among Gulf property platforms.",
        images: [
          db("05-user-research-light", 1555, "Understanding real users"),
          db("06-competitor-analysis", 3356, "Competitor analysis — among Gulf property platforms, where should BROKER stand?"),
          db("07-image-519", 1604, "Your next chapter, one address away"),
          db("08-user-personas", 2967, "User personas"),
          db("09-how-might-we", 2083, "How might we rebuild trust in every deal?"),
        ],
      },
      {
        label: "03",
        title: "Structure & flows",
        intro: "Structuring the platform, and the path from logging in to a submitted request.",
        images: [
          db("10-information-architecture", 1769, "Information architecture — structuring the platform"),
          db("11-user-flow", 4500, "User flow — from log in to a submitted request, or just ask Darek"),
          db("12-frame-2147231067", 1557, "The BROKER website"),
        ],
      },
      {
        label: "04",
        title: "UI design",
        intro: "Bilingual design guidelines and the key screens that move a buyer to a deal.",
        images: [
          db("13-design-guidelines-option-2", 2135, "Design guidelines — DIN Next LT W23, bilingual Arabic & Latin"),
          db("14-key-screens", 3781, "Key screens — the moments that move a buyer to a deal"),
        ],
      },
      {
        label: "05",
        title: "Darek · AI assistant (2026)",
        intro: "A 2026 update: Darek turns BROKER into a conversation — search, request and track in one chat, backed by an automated listing matcher.",
        images: [
          db("15-meet-darek-ai-assistant", 1944, "Meet Darek, your real-estate assistant"),
          db("16-behind-darek-automation", 2251, "The engine behind Darek — n8n, Gemini and RAG matching listings to each buyer"),
        ],
      },
      {
        label: "06",
        title: "Web & mobile app",
        intro: "The mobile app and the full product across web and mobile.",
        images: [
          db("17-mobile-app-showcase", 1667, "Mobile app — from a single request to offers in your pocket"),
          db("18-frame-2147231069", 4360, "The full website & app"),
          db("19-thank-you", 1292, "Thank you for watching"),
        ],
      },
    ],
  },
  dubizzle: {
    kind: "UI/UX Case Study",
    tagline: "A redesign concept for an app to trade used products.",
    banner: dz("01", 2000, 1367, "dubizzle redesign concept — cover"),
    brand: "dubizzle (concept)",
    industry: "Marketplace · Classifieds",
    platforms: "Mobile app",
    services: ["UX Research", "UI Design", "Competitive Analysis", "User Personas", "Information Architecture", "User Flows", "Wireframes", "Style Guide"],
    role: "Team Lead · UX/UI Designer",
    links: { behance: "https://www.behance.net/gallery/182032653/Dubizzle-Redesign-Concept-Case-Study-(UXUI)" },
    about: [
      "A redesign of dubizzle — the free platform to buy and sell almost anything, from real estate and cars to jobs, within your local community.",
      "I led a team of six UX/UI designers through the full process — understand, define, ideate, design and test — over six weeks: user research with a target audience of working people aged 18–60, competitive analysis, empathy maps and personas, information architecture and user flows, then wireframes, a style guide and the final UI.",
    ],
    sections: [
      {
        label: "01",
        title: "Overview",
        intro: "The product, the team and the plan: a design-thinking process spread over a six-week timeline.",
        images: [
          dz("02", 2000, 1172, "Product overview, responsibility & tools"),
          dz("03", 2000, 1252, "The team — six UX/UI designers, led by me"),
          dz("04", 2000, 1241, "Design process — understand, define, ideate, design, test"),
          dz("05", 2000, 1264, "Design timeline — six weeks"),
        ],
      },
      {
        label: "02",
        title: "Research",
        intro: "Who uses the app and what gets in their way: a survey, interviews and a look at the competitors.",
        images: [
          dz("06", 2000, 1326, "Product users — working people aged 18–60"),
          dz("07", 2000, 4361, "User research — quantitative survey results"),
          dz("08", 2000, 2533, "Qualitative research — interview questions"),
          dz("09", 2000, 2021, "Competitive analysis — OpenSooq, Al-Waseet, eBay"),
          dz("10", 2000, 1138, "User needs"),
        ],
      },
      {
        label: "03",
        title: "From needs to features",
        intro: "Each user need answered by a feature — some of them unique to this concept.",
        images: [
          dz("11", 2000, 670, "Unique features"),
          dz("12", 2000, 1441, "Features & functionalities to resolve user needs"),
        ],
      },
      {
        label: "04",
        title: "Empathy & personas",
        intro: "What buyers and sellers say, think, do and feel — turned into personas and a story.",
        images: [
          dz("13", 2000, 1660, "Empathy map"),
          dz("14", 2000, 2528, "Empathy map"),
          dz("15", 2000, 2089, "User persona — Medhat, software engineer"),
          dz("16", 2000, 2284, "User persona — Jahan, housewife"),
          dz("17", 2000, 1958, "Story board"),
        ],
      },
      {
        label: "05",
        title: "Structure & flows",
        intro: "The information architecture, the task flows for sellers and buyers, and mid-fidelity wireframes.",
        images: [
          dz("18", 2000, 2711, "Information architecture"),
          dz("19", 2000, 5635, "Task flows — sign up / log in, seller and buyer flows"),
          dz("20", 2000, 5635, "Mid-fidelity wireframes"),
        ],
      },
      {
        label: "06",
        title: "UI design",
        intro: "A style guide — typography, colour, iconography and components — and the final screens.",
        images: [
          dz("21", 2000, 4339, "Style guide"),
          dz("22", 2000, 3742, "Visual design — home, the ad page, social media for the ad"),
          dz("23", 2000, 3804, "Other screens"),
        ],
      },
    ],
  },
  "fast-cash": {
    kind: "UI/UX Case Study",
    tagline: "An e-wallet app with the services of a bank wallet.",
    banner: { src: "/images/work/fast-cash.webp", width: 2000, height: 1411, caption: "Fast Cash — e-wallet app cover" },
    brand: "Fast Cash",
    industry: "FinTech · Digital wallet",
    platforms: "Mobile app",
    services: ["User Research", "Competitive Analysis", "User Personas", "Information Architecture", "User Flows", "Wireframes", "Prototyping", "Usability Testing", "Visual Design"],
    role: "UI/UX Designer",
    links: { behance: "https://www.behance.net/gallery/183806721/Fast-Cash-Case-Study-(UXUI)" },
    about: [
      "Fast Cash is an electronic wallet designed to make everyday financial transactions easier — an alternative to carrying cash, where users can save their money and stay in control of what they spend.",
      "E-wallets are used more every day, and users expect more from them. I took the product from research — a survey of 55 potential users aged 20–50, interviews and a competitive analysis — through personas, information architecture and user flows, to the style guide and final UI.",
    ],
    sections: [
      {
        label: "01",
        title: "Research & strategy",
        intro: "The overview, my role and the design-thinking process, then the problems and solutions, the survey, interviews and the competitive analysis.",
        seamless: true,
        images: fastCashPart(1, 9, 843, "Overview, process, problem vs solution, survey, interviews & competitive analysis", 880), // cover cropped off: it is already the banner
      },
      {
        label: "02",
        title: "Empathy, personas & flows",
        intro: "Empathy maps and personas turned into user stories, an information architecture and the core user flows — sign up, home, wallet and menu.",
        seamless: true,
        images: fastCashPart(2, 10, 1254, "Empathy maps, personas, user story, information architecture & user flows"),
      },
      {
        label: "03",
        title: "UI design",
        intro: "The style guide — colour, Inter typography and iconography — and the final screens built with it.",
        seamless: true,
        images: fastCashPart(3, 7, 1697, "Style guide & UI screens"),
      },
    ],
  },
  "igate-accelerator-ui": {
    kind: "UI Case Study",
    tagline: "One system for every founder decision.",
    banner: ui("02-cover-the-igate-building", 2000, 1600, "iGate Accelerator — design system, UI & mockups cover"),
    brand: "iGate",
    industry: "FinTech & Investment · Venture & startups, KSA",
    platforms: "Web app · 4 responsive breakpoints",
    services: ["Design System", "UI Design", "Mockups", "Prototyping"],
    role: "Senior Product Designer",
    links: { behance: "https://www.behance.net/gallery/258222639/iGate-Accelerator-UI-and-Design-System" },
    about: [
      "The end-to-end design of iGate Accelerator: one premium workspace where founders shape their idea, model the business and the numbers, and walk into the investor room ready.",
      "The Accelerator design system turns iGate's brand into a working product language — colour, type, spacing, grid and components shared across all seven planning models, the Business Plan and the Pitch Deck.",
    ],
    sections: [
      {
        label: "01",
        title: "Design system",
        intro: "Foundations, components and patterns: 11-step colour ramps, 11 Manrope type styles, a 4px spacing base and 31 component sets — the same tokens in every model.",
        images: [
          ui("03-design-system", 2000, 1622, "Design system — one system for every founder decision"),
          ui("04-brand-architecture", 2000, 1241, "Brand architecture"),
          ui("05-colour", 2000, 2001, "Colour"),
          ui("06-typography", 2000, 1774, "Typography"),
          ui("07-spacing-grid", 2000, 1783, "Spacing & grid"),
          ui("08-iconography", 2000, 898, "Iconography"),
          ui("09-components", 2000, 5969, "Components"),
          ui("10-system-in-use-v2", 2000, 1339, "System in use — same tokens, every model"),
        ],
      },
      {
        label: "02",
        title: "Start your idea",
        intro: "Where every founder begins: capturing ideas and shaping the first one into an Idea Model.",
        images: [ui("11-ideas", 2000, 1472, "Ideas"), ui("12-idea-model", 2000, 2338, "Idea Model")],
      },
      {
        label: "03",
        title: "Advisory",
        intro: "Finding the right advisor by specialty, reviewing profiles and booking a paid session.",
        images: [
          ui("13-advisory-cover", 2000, 1733, "Advisory"),
          ui("14-advisory-specialty", 2000, 1440, "Advisory — choose a specialty"),
          ui("15-advisory-advisors", 2000, 1440, "Advisory — advisors"),
          ui("16-advisory-intro", 2000, 1311, "Advisory — introduction"),
          ui("17-advisory-payment", 2000, 1446, "Advisory — payment"),
        ],
      },
      {
        label: "04",
        title: "Portfolio & chat",
        intro: "The founder's portfolio of ideas, and a chat to stay in touch with advisors and the team.",
        images: [
          ui("18-my-portfolio", 2000, 1978, "My Portfolio"),
          ui("19-chat-cover", 2000, 1399, "Chat"),
          ui("20-chat", 2000, 1472, "Chat — conversations"),
        ],
      },
      {
        label: "05",
        title: "Build & promote the startup",
        intro: "The business behind the idea — risks, financial statements, team and equity — and the dashboard that promotes it.",
        images: [
          ui("21-risk-register", 2000, 2222, "Risk Register"),
          ui("22-financial-statements", 2000, 1887, "Financial Statements"),
          ui("23-capitalization-table", 2000, 2113, "Capitalization Table"),
          ui("24-team-roles", 2000, 1759, "Team Roles"),
          ui("25-cap-table-equity", 2000, 2007, "Cap Table & Equity"),
          ui("26-promote-dashboard", 2000, 2467, "Promote Dashboard"),
        ],
      },
      {
        label: "06",
        title: "Account settings",
        intro: "Votes, rewards, plan, profile and payment history in one settings area.",
        images: [
          ui("27-account-settings-cover", 2000, 1333, "Account Settings"),
          ui("28-vote-management", 2000, 1957, "Vote Management"),
          ui("29-voting-rewards", 2000, 2039, "Voting Rewards"),
          ui("30-current-plan", 2000, 1464, "Current Plan"),
          ui("31-my-profile", 2000, 1637, "My Profile"),
          ui("32-payment-history", 2000, 1456, "Payment History"),
        ],
      },
      {
        label: "07",
        title: "Subscriptions",
        intro: "Choosing a plan and paying for it, in a few clear steps.",
        images: [
          ui("33-subscripation-cover", 2000, 1444, "Subscriptions"),
          ui("35-subscriptions", 2000, 1478, "Subscriptions — plans"),
          ui("34-payment", 2000, 1478, "Payment"),
        ],
      },
    ],
  },
  "igate-accelerator": {
    kind: "UX Case Study",
    tagline: "Where bold ideas become investable.",
    banner: ux("01-cover", 2000, 1333, "iGate Accelerator — UX case study cover"),
    brand: "iGate",
    industry: "FinTech & Investment · Venture & startups, KSA",
    platforms: "Web workspace for founders",
    services: ["UX Research", "UX Strategy", "Information Architecture", "User Flows"],
    role: "Senior Product Designer",
    about: [
      "iGate Accelerator gives early-stage founders one place to develop an idea, test the assumptions behind it and prepare a business plan and pitch. Founders walk in with an idea and walk out with a business model, a financial plan, a funding strategy and a pitch investors can't ignore.",
      "I led the UX process, aligned feature requirements with stakeholders and investors, and followed the product through development — meeting developers to explain each requirement, then verifying what had been implemented.",
    ],
    links: { behance: "https://www.behance.net/gallery/258217623/iGate-Accelerator-UX-Case-Study", video: "/videos/igate-accelerator-ux.mp4" },
    sections: [
      {
        label: "01",
        title: "Overview",
        intro: "What the product does, what the business needed from it, and where I fit in.",
        images: [
          ux("02-project-overview", 2000, 1487, "Project overview — define the idea, build the business, prepare the pitch"),
          ux("03-business-requirements", 2000, 2439, "Business requirements"),
          ux("04-my-role-v2", 2000, 1106, "My role — UX process, feature definition, development follow-through"),
        ],
      },
      {
        label: "02",
        title: "Approach",
        intro: "A design-thinking process that connects each founder challenge to a specific part of the experience.",
        images: [
          ux("05-design-thinking", 2000, 974, "Design thinking process"),
          ux("06-problem-to-solution", 2000, 2458, "Problem → solution — from fragmented work to a pitch"),
        ],
      },
      {
        label: "03",
        title: "Research",
        intro: "Evidence, founder perspectives and the competitive landscape, turned into empathy maps, personas and one founder's story.",
        images: [
          ux("07-research-evidence", 2000, 1782, "Research evidence"),
          ux("08-founder-perspectives", 2000, 1312, "Founder perspectives"),
          ux("09-competitive-landscape", 2000, 1800, "Competitive landscape"),
          ux("10-empathy-maps", 2000, 1361, "Empathy maps"),
          ux("11-user-personas", 2000, 2289, "User personas"),
          ux("12-saras-story", 2000, 2924, "Sara's story"),
        ],
      },
      {
        label: "04",
        title: "From research to design",
        intro: "How the findings became the product's structure: information architecture and the core user flow.",
        images: [
          ux("14-research-to-design", 2000, 2217, "Research to design"),
          ux("16-information-architecture", 2000, 2288, "Information architecture"),
          ux("17-user-flow", 2000, 2243, "User flow"),
        ],
      },
      {
        label: "05",
        title: "Product modules",
        intro: "Key modules of the workspace that grew out of this work.",
        images: [
          ux("13-marketing-cover", 2000, 1600, "Marketing model"),
          ux("15-promote-cover", 2000, 1600, "Promote your startup"),
          ux("18-subscriptions-cover", 2000, 1444, "Subscriptions"),
        ],
      },
    ],
  },
};

/** The case study in the page's language: Arabic copy laid over the English one (images stay). */
export function getCaseStudy(slug: string, locale: Locale): CaseStudy | undefined {
  const cs = caseStudies[slug];
  const ar = locale === "ar" ? caseStudiesAr[slug] : undefined;
  if (!cs || !ar) return cs;
  return {
    ...cs,
    kind: cs.kind && ar.kind,
    tagline: ar.tagline,
    banner: { ...cs.banner, caption: ar.bannerCaption },
    brand: ar.brand ?? cs.brand,
    industry: ar.industry,
    platforms: ar.platforms,
    services: ar.services,
    role: ar.role,
    about: ar.about,
    sections: cs.sections.map((s, i) => {
      const t = ar.sections[i];
      if (!t) return s;
      return {
        ...s,
        title: t.title,
        intro: t.intro ?? s.intro,
        images: s.images.map((img, j) => ({ ...img, caption: t.captions[s.seamless ? 0 : j] ?? img.caption })),
      };
    }),
  };
}

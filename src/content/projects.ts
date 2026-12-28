// All case studies (from Mostafa's portfolio Drive, classified 2026-11-29).
// Home shows `featuredProjects`; /work shows `allProjects` with a filter by product type.
// Every project has English and Arabic copy (pick() falls back to English if one is missing).
// Projects without `cover` get a designed placeholder tile until covers arrive.
import type { Locale } from "@/i18n/config";

export type Localized = { en: string; ar?: string };
export type LocalizedList = { en: string[]; ar?: string[] };

export type ProjectType = "web-app" | "mobile" | "website" | "landing" | "freelance";

export type ProjectCover = {
  src: string;
  width: number;
  height: number;
  /** focal point when the card crops the cover (CSS object-position) */
  focus?: string;
};

export type Project = {
  slug: string;
  type: ProjectType;
  name: Localized;
  title: Localized;
  summary: Localized;
  tags: LocalizedList;
  cover?: ProjectCover;
};

/** Pick the locale's text, falling back to English. */
export const pick = (v: Localized, locale: Locale) => v[locale] ?? v.en;
export const pickList = (v: LocalizedList, locale: Locale) => v[locale] ?? v.en;

const cover = (file: string, width: number, height: number, focus?: string): ProjectCover => ({
  src: `/images/work/${file}.webp`,
  width,
  height,
  focus,
});

export const projectTypes: ProjectType[] = ["web-app", "mobile", "website", "landing", "freelance"];

export const allProjects: Project[] = [
  // ---------- Web Apps & Dashboards ----------
  {
    slug: "igate-accelerator",
    type: "web-app",
    name: { en: "iGate", ar: "iGate" },
    title: { en: "iGate Accelerator — FinTech UX Case Study", ar: "مسرّعة iGate — دراسة حالة تجربة المستخدم في التقنية المالية" },
    summary: {
      en: "How a workspace for early-stage founders was shaped: from research and personas to the architecture that takes an idea to an investor pitch.",
      ar: "كيف تشكّلت مساحة عمل للمؤسسين في المراحل المبكرة: من البحث والشخصيات إلى البنية التي تنقل الفكرة إلى عرض للمستثمرين.",
    },
    tags: { en: ["FinTech", "Investment", "UX Research"], ar: ["التقنية المالية", "الاستثمار", "أبحاث المستخدم"] },
    cover: { src: "/images/work/igate-accelerator/ux/01-cover.webp", width: 2000, height: 1333 },
  },
  {
    slug: "igate-accelerator-ui",
    type: "web-app",
    name: { en: "iGate", ar: "iGate" },
    title: { en: "iGate Accelerator — FinTech Design System, UI & Mockups", ar: "مسرّعة iGate — نظام التصميم والواجهات والموك أب للتقنية المالية" },
    summary: {
      en: "The design system and high-fidelity product: ideas, advisory, chat, financial models, cap tables, promotion and subscriptions.",
      ar: "نظام التصميم والمنتج بدقة عالية: الأفكار، الاستشارات، المحادثة، النماذج المالية، جداول الملكية، الترويج والاشتراكات.",
    },
    tags: { en: ["FinTech", "Design System", "UI Design"], ar: ["التقنية المالية", "نظام التصميم", "تصميم الواجهات"] },
    cover: { src: "/images/work/igate-accelerator/ui/01-cover.webp", width: 2000, height: 1566 },
  },
  {
    slug: "fanni",
    type: "web-app",
    name: { en: "Fanni", ar: "فنّي" },
    title: { en: "Fanni Business | B2B SaaS Dashboard | UX/UI Case Study", ar: "فنّي للأعمال | لوحة تحكم SaaS للشركات | دراسة حالة UX/UI" },
    summary: {
      en: "A property-maintenance dashboard to create, track and close service orders across buildings and units.",
      ar: "لوحة تحكم لصيانة العقارات لإنشاء طلبات الخدمة ومتابعتها وإغلاقها عبر المباني والوحدات.",
    },
    tags: { en: ["Operations", "PropTech", "Dashboard"], ar: ["العمليات", "العقارات", "لوحات تحكم"] },
    cover: { src: "/images/work/fanni/01-cover.webp", width: 2000, height: 1600 },
  },
  {
    slug: "igate-admin",
    type: "web-app",
    name: { en: "iGate Admin", ar: "إدارة iGate" },
    title: { en: "iGate Super Admin — running the whole ecosystem", ar: "لوحة إدارة iGate — تشغيل المنظومة كاملة" },
    summary: {
      en: "One control panel for subscriptions, coupons, apps, users, roles and push notifications across the iGate platform.",
      ar: "لوحة تحكم واحدة للاشتراكات والكوبونات والتطبيقات والمستخدمين والصلاحيات والإشعارات عبر منصة iGate.",
    },
    tags: { en: ["Admin Panel", "SaaS", "Permissions"], ar: ["لوحة إدارة", "SaaS", "الصلاحيات"] },
  },
  {
    slug: "bda-crm",
    type: "web-app",
    name: { en: "BDA CRM", ar: "BDA CRM" },
    title: { en: "BDA PropTech CRM — leads, units and deals in one place", ar: "BDA CRM العقاري — العملاء والوحدات والصفقات في مكان واحد" },
    summary: {
      en: "A real-estate CRM web app that helps the sales team move every lead from first contact to a closed deal.",
      ar: "نظام CRM عقاري على الويب يساعد فريق المبيعات على نقل كل عميل محتمل من أول تواصل حتى إتمام الصفقة.",
    },
    tags: { en: ["CRM", "PropTech", "Web App"], ar: ["CRM", "العقارات", "تطبيق ويب"] },
  },
  {
    slug: "fluide-ai",
    type: "web-app",
    name: { en: "Fluide AI", ar: "Fluide AI" },
    title: { en: "Fluide AI — a health dashboard with an AI assistant", ar: "Fluide AI — لوحة صحية بمساعد ذكاء اصطناعي" },
    summary: {
      en: "A health dashboard that turns personal health data into clear, AI-guided insights and daily support.",
      ar: "لوحة صحية تحوّل البيانات الصحية الشخصية إلى رؤى واضحة بإرشاد الذكاء الاصطناعي ودعم يومي.",
    },
    tags: { en: ["HealthTech", "AI", "Dashboard"], ar: ["التقنية الصحية", "الذكاء الاصطناعي", "لوحات تحكم"] },
  },

  // ---------- Mobile Apps ----------
  {
    slug: "fast-cash",
    type: "mobile",
    name: { en: "Fast Cash", ar: "فاست كاش" },
    title: { en: "Fast Cash — a FinTech wallet that feels effortless", ar: "فاست كاش — محفظة مالية رقمية بلا تعقيد" },
    summary: {
      en: "An electronic wallet app with bank-wallet services, from top-up to transfer, in a few clear steps.",
      ar: "تطبيق محفظة إلكترونية بخدمات المحفظة البنكية، من الشحن حتى التحويل بخطوات واضحة.",
    },
    tags: { en: ["FinTech", "Wallet", "Mobile"], ar: ["التقنية المالية", "المحافظ", "موبايل"] },
    cover: cover("fast-cash", 2000, 1411, "50% 30%"),
  },
  {
    slug: "dubizzle",
    type: "mobile",
    name: { en: "dubizzle", ar: "دوبيزل" },
    title: { en: "dubizzle — a redesign concept for buying and selling", ar: "دوبيزل — تصور جديد للبيع والشراء" },
    summary: {
      en: "A UI/UX redesign concept that makes trading used products simpler, more personal and easier to trust.",
      ar: "تصور لإعادة تصميم تجربة دوبيزل يجعل تداول المنتجات المستعملة أبسط وأكثر ثقة.",
    },
    tags: { en: ["Marketplace", "Mobile", "Redesign"], ar: ["المتاجر", "موبايل", "إعادة تصميم"] },
    cover: cover("dubizzle", 2000, 1367, "50% 8%"),
  },
  {
    slug: "bda-app",
    type: "mobile",
    name: { en: "BDA App", ar: "تطبيق BDA" },
    title: { en: "BDA PropTech App — property in your pocket", ar: "تطبيق BDA العقاري — العقار في جيبك" },
    summary: {
      en: "The mobile side of the BDA platform: browse projects and units, save favourites and stay in touch with sales.",
      ar: "الجانب المحمول من منصة BDA: تصفح المشاريع والوحدات، احفظ المفضلة وابقَ على تواصل مع المبيعات.",
    },
    tags: { en: ["PropTech", "Mobile", "iOS & Android"], ar: ["العقارات", "موبايل", "iOS وأندرويد"] },
  },

  // ---------- Websites ----------
  {
    slug: "deal-broker",
    type: "website",
    name: { en: "Deal Broker", ar: "ديل بروكر" },
    title: { en: "Deal Broker — finding property on the map", ar: "ديل بروكر — العقار على الخريطة" },
    summary: {
      en: "Map-based property search, request matching and digital documentation for the Saudi real-estate market.",
      ar: "بحث عن العقارات عبر الخريطة ومطابقة الطلبات والتوثيق الرقمي لسوق العقارات السعودي.",
    },
    tags: { en: ["PropTech", "Maps", "Arabic"], ar: ["العقارات", "الخرائط", "عربي"] },
    cover: cover("deal-broker", 2000, 1125),
  },
  {
    slug: "siwaar",
    type: "website",
    name: { en: "Siwaar", ar: "سوار" },
    title: { en: "Siwaar — a website that sells digital growth", ar: "سوار — موقع يسوّق للنمو الرقمي" },
    summary: {
      en: "An Arabic-first website for a digital marketing agency, built to turn visitors into price requests.",
      ar: "موقع عربي أولًا لوكالة تسويق رقمي، مصمم لتحويل الزوار إلى طلبات عروض أسعار.",
    },
    tags: { en: ["Marketing", "Agency", "RTL"], ar: ["التسويق", "وكالات", "عربي"] },
    cover: cover("siwaar", 2000, 1125),
  },
  {
    slug: "itqan-al-quran",
    type: "website",
    name: { en: "Itqan Al-Quran", ar: "إتقان القرآن" },
    title: { en: "Itqan Al-Quran — a Quran learning platform for every reader", ar: "إتقان القرآن — منصة لتعلّم القرآن لكل قارئ" },
    summary: {
      en: "A calm web experience for memorization and recitation, with prayer times, daily goals and progress.",
      ar: "تجربة ويب هادئة للحفظ والتلاوة، مع مواقيت الصلاة والأهداف اليومية ومتابعة التقدّم.",
    },
    tags: { en: ["EdTech", "Bilingual", "Web"], ar: ["التعليم", "ثنائي اللغة", "ويب"] },
    cover: cover("itqan-al-quran", 2000, 1125),
  },
  // GIVC: one healthcare group, a corporate gateway + six specialist service websites
  {
    slug: "givc-main",
    type: "website",
    name: { en: "GIVC", ar: "GIVC" },
    title: { en: "GIVC — one healthcare group, six services", ar: "GIVC — مجموعة صحية واحدة وست خدمات" },
    summary: {
      en: "The corporate gateway of a Saudi healthcare group: it explains the whole offer and routes each visitor to the right specialist service.",
      ar: "البوابة الرئيسية لمجموعة صحية سعودية: تشرح العرض كاملًا وتوجّه كل زائر إلى الخدمة المتخصصة المناسبة.",
    },
    tags: { en: ["HealthTech", "Corporate", "Bilingual"], ar: ["التقنية الصحية", "موقع شركة", "ثنائي اللغة"] },
  },
  {
    slug: "givc-it",
    type: "website",
    name: { en: "GIVC IT", ar: "GIVC IT" },
    title: { en: "GIVC IT — digital systems for healthcare", ar: "GIVC IT — أنظمة رقمية للرعاية الصحية" },
    summary: {
      en: "A specialist website that explains GIVC's digital-systems services for hospitals and clinics and leads to a service enquiry.",
      ar: "موقع متخصص يشرح خدمات الأنظمة الرقمية من GIVC للمستشفيات والعيادات ويقود إلى طلب الخدمة.",
    },
    tags: { en: ["HealthTech", "IT Services", "B2B"], ar: ["التقنية الصحية", "خدمات تقنية", "B2B"] },
  },
  {
    slug: "givc-equipment",
    type: "website",
    name: { en: "GIVC Equipment", ar: "GIVC للأجهزة" },
    title: { en: "GIVC Medical Equipment — devices, installation and support", ar: "GIVC للأجهزة الطبية — الأجهزة والتركيب والدعم" },
    summary: {
      en: "Connects medical devices with their installation and after-sales support, with a clear path to request a quote.",
      ar: "يربط الأجهزة الطبية بتركيبها ودعم ما بعد البيع، مع طريق واضح لطلب عرض سعر.",
    },
    tags: { en: ["HealthTech", "Medical Devices", "B2B"], ar: ["التقنية الصحية", "الأجهزة الطبية", "B2B"] },
  },
  {
    slug: "givc-medication",
    type: "website",
    name: { en: "GIVC Medication", ar: "GIVC للأدوية" },
    title: { en: "GIVC Medication — supply and logistics", ar: "GIVC للأدوية — التوريد والخدمات اللوجستية" },
    summary: {
      en: "Makes GIVC's medication supply and logistics capability easy to understand for healthcare buyers.",
      ar: "يجعل قدرات GIVC في توريد الأدوية والخدمات اللوجستية سهلة الفهم لمشتري الرعاية الصحية.",
    },
    tags: { en: ["HealthTech", "Supply Chain", "B2B"], ar: ["التقنية الصحية", "سلاسل الإمداد", "B2B"] },
  },
  {
    slug: "givc-rcm",
    type: "website",
    name: { en: "GIVC RCM", ar: "GIVC RCM" },
    title: { en: "GIVC RCM — claims and revenue, clarified", ar: "GIVC RCM — المطالبات والإيرادات بوضوح" },
    summary: {
      en: "Clarifies the revenue-cycle management offer — claims, billing and revenue — for healthcare providers.",
      ar: "يوضح خدمة إدارة دورة الإيرادات — المطالبات والفوترة والإيرادات — لمقدمي الرعاية الصحية.",
    },
    tags: { en: ["HealthTech", "RCM", "B2B"], ar: ["التقنية الصحية", "دورة الإيرادات", "B2B"] },
  },
  {
    slug: "givc-hr",
    type: "website",
    name: { en: "GIVC HR", ar: "GIVC للموارد البشرية" },
    title: { en: "GIVC HR — people and operations for healthcare", ar: "GIVC للموارد البشرية — الكوادر والتشغيل للرعاية الصحية" },
    summary: {
      en: "Connects healthcare staffing needs with GIVC's people and operational support services.",
      ar: "يربط احتياجات التوظيف الصحي بخدمات GIVC في الكوادر والدعم التشغيلي.",
    },
    tags: { en: ["HealthTech", "HR", "B2B"], ar: ["التقنية الصحية", "الموارد البشرية", "B2B"] },
  },
  {
    slug: "givc-tourism",
    type: "website",
    name: { en: "GIVC Travel", ar: "GIVC للسياحة" },
    title: { en: "GIVC Medical Tourism — care and travel in one journey", ar: "GIVC للسياحة العلاجية — العلاج والسفر في رحلة واحدة" },
    summary: {
      en: "Destinations, tailored medical packages and a guided request that brings treatment and travel together.",
      ar: "وجهات وباقات علاجية مخصصة وطلب موجَّه يجمع العلاج والسفر معًا.",
    },
    tags: { en: ["HealthTech", "Medical Tourism", "Booking"], ar: ["التقنية الصحية", "السياحة العلاجية", "الحجز"] },
  },
  // working name until Mostafa sends the real one
  {
    slug: "arseer",
    type: "website",
    name: { en: "Arseer", ar: "أرسير" },
    title: { en: "Arseer — a home for books", ar: "أرسير — بيت للكتب" },
    summary: {
      en: "A website for discovering books, exploring authors and categories, and getting the next read.",
      ar: "موقع لاكتشاف الكتب واستكشاف المؤلفين والتصنيفات والوصول إلى قراءتك التالية.",
    },
    tags: { en: ["Books", "Publishing", "Web"], ar: ["الكتب", "النشر", "ويب"] },
  },

  // ---------- Landing Pages ----------
  {
    slug: "artisan",
    type: "landing",
    name: { en: "Artisan", ar: "أرتيزان" },
    title: { en: "Artisan — a digital agency landing page", ar: "أرتيزان — صفحة هبوط لوكالة رقمية" },
    summary: {
      en: "An Arabic, right-to-left landing page that presents a digital agency's services and wins new briefs.",
      ar: "صفحة هبوط عربية من اليمين لليسار تعرض خدمات وكالة رقمية وتجلب طلبات جديدة.",
    },
    tags: { en: ["Agency", "Marketing", "RTL"], ar: ["وكالات", "التسويق", "عربي"] },
  },
  {
    slug: "medical",
    type: "landing",
    name: { en: "Medical Healthcare", ar: "ميديكال للرعاية الصحية" },
    title: { en: "Medical Healthcare — a landing page built on trust", ar: "ميديكال للرعاية الصحية — صفحة هبوط مبنية على الثقة" },
    summary: {
      en: "A healthcare landing page that puts doctors, services and booking within a few clear scrolls.",
      ar: "صفحة هبوط صحية تضع الأطباء والخدمات والحجز على بعد تمريرات قليلة وواضحة.",
    },
    tags: { en: ["HealthTech", "Booking"], ar: ["التقنية الصحية", "الحجز"] },
    cover: { src: "/images/work/medical/01.webp", width: 1920, height: 1080 },
  },
  {
    slug: "tara",
    type: "landing",
    name: { en: "Tara", ar: "تارا" },
    title: { en: "Tara — an e-commerce landing page, redesigned", ar: "تارا — إعادة تصميم صفحة هبوط لمتجر إلكتروني" },
    summary: {
      en: "A redesign of Tara's store landing page with clearer products, offers and a faster path to checkout.",
      ar: "إعادة تصميم صفحة هبوط متجر تارا بمنتجات وعروض أوضح وطريق أسرع لإتمام الشراء.",
    },
    tags: { en: ["E-commerce", "Redesign"], ar: ["التجارة الإلكترونية", "إعادة تصميم"] },
  },
  {
    slug: "zahra",
    type: "landing",
    name: { en: "Zahra", ar: "زهرة" },
    title: { en: "Zahra — an e-commerce landing page", ar: "زهرة — صفحة هبوط لمتجر إلكتروني" },
    summary: {
      en: "A light, product-first store landing page designed to show the collection and drive the first order.",
      ar: "صفحة هبوط خفيفة لمتجر تضع المنتج أولًا، صُممت لعرض المجموعة وتحفيز أول طلب.",
    },
    tags: { en: ["E-commerce", "Retail"], ar: ["التجارة الإلكترونية", "التجزئة"] },
  },

  // ---------- Freelance Work ----------
  {
    slug: "lottomatica-hr",
    type: "web-app",
    name: { en: "Lottomatica", ar: "Lottomatica" },
    title: { en: "Lottomatica — an HR dashboard", ar: "Lottomatica — لوحة موارد بشرية" },
    summary: {
      en: "People, teams, requests and progress in one HR dashboard, built on a clear grid and component set.",
      ar: "الموظفون والفرق والطلبات والتقدّم في لوحة موارد بشرية واحدة، مبنية على شبكة ومكونات واضحة.",
    },
    tags: { en: ["HR", "Dashboard"], ar: ["الموارد البشرية", "لوحات تحكم"] },
    cover: { src: "/images/work/lottomatica-hr/01-slide-16-9-6.webp", width: 2000, height: 1120 },
  },
  {
    slug: "smartnet",
    type: "web-app",
    name: { en: "SmartNet", ar: "SmartNet" },
    title: { en: "SmartNet — a security dashboard", ar: "SmartNet — لوحة للأمن السيبراني" },
    summary: {
      en: "A simple, clean dashboard for spotting risky activity, high-risk users and devices with issues.",
      ar: "لوحة بسيطة ونظيفة لرصد النشاط الخطر والمستخدمين الأعلى خطورة والأجهزة التي بها مشكلات.",
    },
    tags: { en: ["Security", "Dashboard"], ar: ["الأمن", "لوحات تحكم"] },
    cover: { src: "/images/work/smartnet/01-slide-4-3-4.webp", width: 2000, height: 1477 },
  },
  {
    slug: "sales-dashboard",
    type: "web-app",
    name: { en: "Sales", ar: "المبيعات" },
    title: { en: "Sales Management — a dashboard in light and night", ar: "إدارة المبيعات — لوحة بوضعين نهاري وليلي" },
    summary: {
      en: "Sales performance at a glance, designed in a light theme and a night theme.",
      ar: "أداء المبيعات في لمحة، بتصميم للوضع الفاتح وآخر للوضع الليلي.",
    },
    tags: { en: ["Sales", "Dashboard", "Dark mode"], ar: ["المبيعات", "لوحات تحكم", "الوضع الليلي"] },
    cover: { src: "/images/work/sales-dashboard/01-slide-16-9-1.webp", width: 2000, height: 1125 },
  },
  {
    slug: "earth-track-orders",
    type: "freelance",
    name: { en: "EARTH2.0", ar: "EARTH2.0" },
    title: { en: "EARTH2.0 — tracking every order in real time", ar: "EARTH2.0 — تتبع كل طلب لحظة بلحظة" },
    summary: {
      en: "Live order tracking with driver, route, distance and delivery progress in a linear and a map view.",
      ar: "تتبع مباشر للطلبات مع السائق والمسار والمسافة وتقدم التوصيل، بعرض خطي وعرض على الخريطة.",
    },
    tags: { en: ["Logistics", "Dashboard", "Maps"], ar: ["الخدمات اللوجستية", "لوحات تحكم", "الخرائط"] },
    cover: cover("earth-track-orders/01", 2000, 1422),
  },
  {
    slug: "sign-up",
    type: "freelance",
    name: { en: "Sign up", ar: "التسجيل" },
    title: { en: "Sign-up — a first step that feels easy", ar: "التسجيل — خطوة أولى تبدو سهلة" },
    summary: {
      en: "A clean, friendly sign-up screen that asks for less and explains more.",
      ar: "شاشة تسجيل نظيفة وودودة تطلب أقل وتشرح أكثر.",
    },
    tags: { en: ["Onboarding", "UI"], ar: ["تهيئة المستخدم", "تصميم الواجهات"] },
    cover: cover("sign-up/01", 2000, 1422),
  },
];

const bySlug = (slug: string) => allProjects.find((p) => p.slug === slug)!;

/** Home page selection, in Mostafa's order (2026-12-02: Broker takes Fanni's place, Fanni goes
 * last, Siwaar and Itqan swap places). Projects without a case study yet show "Coming soon".
 * 2026-12-06: Medical Healthcare temporarily takes Fanni's place until Fanni's case study is ready.
 * 2026-12-17: iGate Accelerator UI & Design System goes second.
 * 2026-12-28: Fanni's case study is ready, so Fanni comes back; Medical Healthcare stays, after it.
 * 2026-12-28: Fanni takes Fast Cash's place, Fast Cash takes Broker's, Broker takes Fanni's. */
export const featuredProjects: Project[] = ["igate-accelerator", "igate-accelerator-ui", "deal-broker", "fanni", "itqan-al-quran", "dubizzle", "siwaar", "fast-cash", "medical"].map(bySlug);

/** Companies from the CV, shown in the moving strip (text wordmarks until real logos arrive). */
export const companies = [
  { name: "Azeer Platform", style: "serif" },
  { name: "Artizan", style: "caps" },
  { name: "iGate", style: "sans" },
  { name: "Comma", style: "serif" },
  { name: "Fanni", style: "sans" },
  { name: "MyLink", style: "caps" },
] as const;

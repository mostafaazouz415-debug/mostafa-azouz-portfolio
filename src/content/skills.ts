// Skills & tools from the CV. `kind` drives the pill style; `size` makes the core skills read first.
import type { Locale } from "@/i18n/config";

export type Skill = {
  label: Record<Locale, string>;
  kind: "core" | "skill" | "ai" | "tool" | "feature";
  size?: "lg";
};

const same = (s: string) => ({ en: s, ar: s });

export const skills: Skill[] = [
  // core (largest, ink)
  { label: { en: "Product Design", ar: "تصميم المنتجات" }, kind: "core", size: "lg" },
  { label: { en: "UX Research", ar: "أبحاث المستخدم" }, kind: "core", size: "lg" },
  { label: { en: "Design Systems", ar: "أنظمة التصميم" }, kind: "core", size: "lg" },
  { label: { en: "Design Thinking", ar: "التفكير التصميمي" }, kind: "core", size: "lg" },
  { label: { en: "UI Design", ar: "تصميم الواجهات" }, kind: "core", size: "lg" },
  { label: { en: "UX Design", ar: "تصميم التجربة" }, kind: "core", size: "lg" },
  // featured role (large, gold-orange); kept early so it is among the pills shown on phones
  { label: { en: "Design Engineer", ar: "مهندس تصميم" }, kind: "feature", size: "lg" },
  { label: { en: "UI/UX Developer", ar: "مطوّر UI/UX" }, kind: "core", size: "lg" },
  // research, UX/UI and product collaboration
  { label: { en: "User Interviews", ar: "مقابلات المستخدمين" }, kind: "skill" },
  { label: { en: "Usability Testing", ar: "اختبار قابلية الاستخدام" }, kind: "skill" },
  { label: { en: "Competitive Analysis", ar: "تحليل المنافسين" }, kind: "skill" },
  { label: { en: "Product Discovery", ar: "اكتشاف المنتج" }, kind: "skill" },
  { label: { en: "Journey Mapping", ar: "خرائط رحلة العميل" }, kind: "skill" },
  { label: { en: "Information Architecture", ar: "هيكلة المعلومات" }, kind: "skill" },
  { label: { en: "User Flows", ar: "رحلات المستخدم" }, kind: "skill" },
  { label: { en: "Wireframing", ar: "الهياكل الأولية" }, kind: "skill" },
  { label: { en: "Prototyping", ar: "النماذج التفاعلية" }, kind: "skill" },
  { label: { en: "Product Thinking", ar: "التفكير المنتجي" }, kind: "skill" },
  { label: { en: "Requirements Gathering", ar: "جمع المتطلبات" }, kind: "skill" },
  { label: { en: "Stakeholder Management", ar: "إدارة أصحاب المصلحة" }, kind: "skill" },
  { label: { en: "Agile / Scrum", ar: "Agile / Scrum" }, kind: "skill" },
  { label: { en: "Developer Handoff", ar: "التسليم للمطورين" }, kind: "skill" },
  // AI
  { label: { en: "AI Workflows", ar: "سير عمل بالذكاء الاصطناعي" }, kind: "ai" },
  { label: { en: "AI Agents", ar: "وكلاء الذكاء الاصطناعي" }, kind: "ai" },
  { label: { en: "Prompt Engineering", ar: "هندسة الأوامر" }, kind: "ai" },
  { label: same("MCP"), kind: "ai" },
  // tools
  { label: same("Figma"), kind: "tool", size: "lg" },
  { label: same("FigJam"), kind: "tool" },
  { label: same("Figma Make"), kind: "tool" },
  { label: same("Adobe XD"), kind: "tool" },
  { label: same("Photoshop"), kind: "tool" },
  { label: same("Illustrator"), kind: "tool" },
  { label: same("Maze"), kind: "tool" },
  { label: same("Hotjar"), kind: "tool" },
  { label: same("GA4"), kind: "tool" },
  { label: same("Miro"), kind: "tool" },
  { label: same("Notion"), kind: "tool" },
  { label: same("Claude"), kind: "tool" },
  { label: same("GitHub Copilot"), kind: "tool" },
  { label: same("Lovable"), kind: "tool" },
  { label: same("HTML / CSS"), kind: "tool" },
];

import {
  Amiri,
  Aref_Ruqaa,
  Bodoni_Moda,
  Libre_Baskerville,
  Libre_Caslon_Text,
  Montserrat,
  Mrs_Saint_Delafield,
  Readex_Pro,
} from "next/font/google";

// Design system "Editorial Light" (Figma: Mostafa Azouz → Hero B — EN, node 19:294).

// Display: the big serif word.
export const bodoni = Bodoni_Moda({ subsets: ["latin"], weight: ["800"], variable: "--font-bodoni", display: "swap" });
// Sub-headings: name line, "What I Do".
export const baskerville = Libre_Baskerville({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-baskerville", display: "swap" });
// Body + buttons.
export const caslon = Libre_Caslon_Text({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-caslon", display: "swap" });
// Script signature.
export const delafield = Mrs_Saint_Delafield({ subsets: ["latin"], weight: "400", variable: "--font-delafield", display: "swap" });
// UI: navbar, chips, numbers.
export const montserrat = Montserrat({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-montserrat", display: "swap" });

// Arabic counterparts (not preloaded on English pages).
export const amiri = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-amiri", display: "swap", preload: false });
export const ruqaa = Aref_Ruqaa({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-ruqaa", display: "swap", preload: false });
export const readex = Readex_Pro({ subsets: ["arabic", "latin"], weight: ["400", "500", "600"], variable: "--font-readex", display: "swap", preload: false });

export const fontVariables = [bodoni, baskerville, caslon, delafield, montserrat, amiri, ruqaa, readex].map((f) => f.variable).join(" ");

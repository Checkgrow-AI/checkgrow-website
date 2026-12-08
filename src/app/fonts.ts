/* The site's type (decided 8 December 2026, after the typography lab):
   Forum for headings and display type, Outfit for text, sub-headings and
   controls (body at 300). Geist stays loaded for the product mockups only,
   which show the app in its own font. next/font self-hosts all three at
   build time: no request to Google from a visitor's browser. latin-ext
   covers Croatian, German, French and Portuguese. */
import { Forum, Outfit } from "next/font/google";

export const forum = Forum({ weight: "400", subsets: ["latin", "latin-ext"], variable: "--font-forum", display: "swap" });
export const outfit = Outfit({ subsets: ["latin", "latin-ext"], variable: "--font-outfit", display: "swap" });

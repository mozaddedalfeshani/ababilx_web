import { Noto_Sans_Bengali, Schibsted_Grotesk } from "next/font/google";

export const siteFont = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
  variable: "--font-site",
});

/** The Bangla letters every AbabilX app uses. */
export const siteBanglaFont = Noto_Sans_Bengali({
  subsets: ["bengali"],
  weight: "variable",
  display: "swap",
  preload: false,
  variable: "--font-site-bn",
});

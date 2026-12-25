export type Locale = "en" | "bn";

export type ProductSlug = "talk" | "folio-note" | "wallet" | "guard" | "workspace" | "paper";

export interface Point {
  title: string;
  text: string;
}

export interface Question {
  question: string;
  answer: string;
}

/** Everything a product page says, in one language. */
export interface ProductText {
  /** What it is in two or three words, such as "Private messenger". */
  kind: string;
  /** One line for lists. */
  short: string;
  headline: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  /** Quick answers shown under the headline: where it runs, price, account. */
  facts: Point[];
  features: Point[];
  /** Honest limits a person should know before installing. */
  goodToKnow: string[];
  faqs: Question[];
}

export interface ProductAction {
  href: string;
  label: Record<Locale, string>;
}

export interface Product {
  slug: ProductSlug;
  name: string;
  /** Other names people search for. */
  alternateName?: string;
  icon: string;
  bird: string;
  /** Date the page's words last changed, for the sitemap. */
  updated: string;
  schemaType: "MobileApplication" | "WebApplication" | "SoftwareApplication";
  schemaCategory: string;
  operatingSystem: string;
  /** First action is the main button. Empty means it cannot be downloaded yet. */
  actions: ProductAction[];
  /** Shown in place of a button while there is nothing to download. */
  comingSoon?: Record<Locale, string>;
  text: Record<Locale, ProductText>;
}

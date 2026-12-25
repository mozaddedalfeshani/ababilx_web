import { PRODUCTS, type Locale, type Product } from "@/content/products";
import type { BlogPost } from "./blog";
import { localePath } from "./page-metadata";
import { absoluteUrl, generateBreadcrumbSchema, SITE_NAME, SITE_URL } from "./seo";

const PUBLISHER = { "@id": `${SITE_URL}/#organization` };
const HOME_LABEL: Record<Locale, string> = { en: "Home", bn: "হোম" };
const BLOG_LABEL: Record<Locale, string> = { en: "Blog", bn: "ব্লগ" };

/** One id per app, the same on every page and in both languages. */
function appId(product: Product): string {
  return `${SITE_URL}/${product.slug}#app`;
}

function appSchema(product: Product, locale: Locale, version?: string | null) {
  const [mainAction] = product.actions;
  const isWebLink = mainAction?.href.startsWith("https://");
  return {
    "@type": product.schemaType,
    "@id": appId(product),
    name: product.name,
    alternateName: product.alternateName,
    description: product.text[locale].summary,
    url: absoluteUrl(localePath(locale, `/${product.slug}`)),
    image: absoluteUrl(product.icon),
    applicationCategory: product.schemaCategory,
    operatingSystem: product.operatingSystem,
    softwareVersion: version ?? undefined,
    installUrl: isWebLink ? mainAction.href : undefined,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: PUBLISHER,
  };
}

function breadcrumbs(product: Product, locale: Locale, rest: { name: string; path: string }[] = []) {
  return generateBreadcrumbSchema([
    { name: HOME_LABEL[locale], item: localePath(locale, "/") },
    { name: product.name, item: localePath(locale, `/${product.slug}`) },
    ...rest.map(({ name, path }) => ({ name, item: localePath(locale, path) })),
  ]);
}

export function homePageSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${SITE_NAME} apps`,
    itemListElement: PRODUCTS.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(localePath(locale, `/${product.slug}`)),
      name: product.name,
    })),
  };
}

export function productPageSchema(product: Product, locale: Locale, version?: string | null) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      appSchema(product, locale, version),
      breadcrumbs(product, locale),
      {
        "@type": "FAQPage",
        inLanguage: locale,
        mainEntity: product.text[locale].faqs.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };
}

export function blogPostSchema(product: Product, post: BlogPost, locale: Locale) {
  const path = `/${product.slug}/blog/${post.slug}`;
  const url = absoluteUrl(localePath(locale, path));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#post`,
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.updated,
        inLanguage: locale,
        mainEntityOfPage: url,
        image: absoluteUrl(`/og/${product.slug}`),
        author: PUBLISHER,
        publisher: PUBLISHER,
        about: { "@id": appId(product) },
      },
      breadcrumbs(product, locale, [
        { name: BLOG_LABEL[locale], path: `/${product.slug}/blog` },
        { name: post.title, path },
      ]),
    ],
  };
}

import type { MetadataRoute } from "next";

import { PRODUCTS } from "@/content/products";
import { listPosts } from "@/lib/blog";
import { localePath } from "@/lib/page-metadata";
import { absoluteUrl } from "@/lib/seo";

/** One page in both languages: two entries that name each other. */
function bothLanguages(path: string, updated: string, priority: number): MetadataRoute.Sitemap {
  const languages = {
    en: absoluteUrl(path),
    bn: absoluteUrl(localePath("bn", path)),
    "x-default": absoluteUrl(path),
  };
  return [languages.en, languages.bn].map((url) => ({
    url,
    lastModified: updated,
    priority,
    alternates: { languages },
  }));
}

const LEGAL_PAGES: MetadataRoute.Sitemap = [
  { url: absoluteUrl("/privacy-policy"), lastModified: "2026-08-18", priority: 0.5 },
  { url: absoluteUrl("/account-deletion"), lastModified: "2026-08-18", priority: 0.3 },
  { url: absoluteUrl("/data-deletion"), lastModified: "2026-08-18", priority: 0.3 },
  { url: absoluteUrl("/child-safety"), lastModified: "2026-12-23", priority: 0.3 },
];

function newest(dates: string[]): string {
  return dates.reduce((latest, date) => (date > latest ? date : latest));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = listPosts();
  const newestPost = newest(posts.map((post) => post.updated));
  const newestProduct = newest(PRODUCTS.map((product) => product.updated));

  return [
    ...bothLanguages("/", newestProduct, 1),
    ...PRODUCTS.flatMap(({ slug, updated }) => [
      ...bothLanguages(`/${slug}`, updated, 0.9),
      ...bothLanguages(`/${slug}/blog`, newestPost, 0.6),
    ]),
    ...bothLanguages("/blog", newestPost, 0.6),
    ...posts.flatMap((post) =>
      bothLanguages(`/${post.product}/blog/${post.slug}`, post.updated, 0.7),
    ),
    ...LEGAL_PAGES,
  ];
}

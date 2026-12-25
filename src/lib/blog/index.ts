import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { PRODUCTS, type Locale, type ProductSlug } from "@/content/products";

export interface PostContent {
  title: string;
  description: string;
  date: string;
  updated: string;
  body: string;
}

export interface BlogPost extends PostContent {
  product: ProductSlug;
  slug: string;
}

/** One file per post and language: content/blog/<product>/<slug>.<locale>.md */
const BLOG_ROOT = path.join(process.cwd(), "content", "blog");
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/** Splits "--- key: value ---" from the text and checks nothing is missing. */
export function parsePost(raw: string): PostContent {
  const match = raw.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error("Post has no front matter");

  const fields = new Map<string, string>();
  for (const line of match[1].split("\n")) {
    const colon = line.indexOf(":");
    if (colon > 0) fields.set(line.slice(0, colon).trim(), line.slice(colon + 1).trim());
  }

  const read = (name: string): string => {
    const value = fields.get(name);
    if (!value) throw new Error(`Post has no ${name}`);
    return value;
  };
  const readDate = (name: string): string => {
    const value = read(name);
    if (!DATE_PATTERN.test(value)) throw new Error(`Post has a bad ${name}: ${value}`);
    return value;
  };

  return {
    title: read("title"),
    description: read("description"),
    date: readDate("date"),
    updated: readDate("updated"),
    body: match[2].trim(),
  };
}

export function getPost(product: string, slug: string, locale: Locale): BlogPost | undefined {
  // The address decides which file is read, so only known names get through.
  const owner = PRODUCTS.find((item) => item.slug === product);
  if (!owner || !SLUG_PATTERN.test(slug)) return undefined;

  const file = path.join(BLOG_ROOT, owner.slug, `${slug}.${locale}.md`);
  if (!existsSync(file)) return undefined;
  return { product: owner.slug, slug, ...parsePost(readFileSync(file, "utf8")) };
}

/** Newest first. Without a product: the posts of every product. */
export function listPosts(product?: ProductSlug, locale: Locale = "en"): BlogPost[] {
  const owners = PRODUCTS.filter((item) => !product || item.slug === product);
  const posts = owners.flatMap(({ slug: owner }) => {
    const folder = path.join(BLOG_ROOT, owner);
    if (!existsSync(folder)) return [];
    const ending = `.${locale}.md`;
    return readdirSync(folder)
      .filter((name) => name.endsWith(ending))
      .map((name) => getPost(owner, name.slice(0, -ending.length), locale))
      .filter((post) => post !== undefined);
  });
  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

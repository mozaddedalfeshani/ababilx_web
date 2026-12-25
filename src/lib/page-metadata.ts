import type { Metadata } from "next";

import type { Locale } from "@/content/products";
import { absoluteUrl, SITE_NAME } from "./seo";

/** English pages live at "/x", the Bangla version of the same page at "/bn/x". */
export function localePath(locale: Locale, path: string): string {
  if (locale === "en") return path;
  return path === "/" ? "/bn" : `/bn${path}`;
}

interface PageMetadataInput {
  title: string;
  description: string;
  /** The English address of the page, such as "/talk". */
  path: string;
  locale: Locale;
  image?: string;
  /** Set for blog posts: when it was first published and last changed. */
  published?: string;
  updated?: string;
}

export function pageMetadata(input: PageMetadataInput): Metadata {
  const { title, description, path, locale, image = "/opengraph-image", published, updated } = input;
  const canonical = localePath(locale, path);
  const shared = {
    title,
    description,
    url: absoluteUrl(canonical),
    siteName: SITE_NAME,
    locale: locale === "bn" ? "bn_BD" : "en_US",
    images: [{ url: image, width: 1200, height: 630, alt: title }],
  };

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical,
      languages: { en: path, bn: localePath("bn", path), "x-default": path },
    },
    openGraph: published
      ? { ...shared, type: "article", publishedTime: published, modifiedTime: updated }
      : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

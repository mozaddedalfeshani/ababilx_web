import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { findProduct, PRODUCTS, type Locale, type Product } from "@/content/products";
import { SITE_COPY } from "@/content/site-copy";
import { getPost, listPosts, type BlogPost } from "./blog";
import { pageMetadata } from "./page-metadata";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, SITE_NAME } from "./seo";

/** The English and Bangla routes are thin; what they share lives here. */

export type ProductParams = { params: Promise<{ product: string }> };
export type PostParams = { params: Promise<{ product: string; post: string }> };

export const productStaticParams = () => PRODUCTS.map(({ slug }) => ({ product: slug }));
export const postStaticParams = () =>
  listPosts().map(({ product, slug }) => ({ product, post: slug }));

export async function loadProduct({ params }: ProductParams): Promise<Product> {
  return findProduct((await params).product) ?? notFound();
}

export async function loadPost(
  { params }: PostParams,
  locale: Locale,
): Promise<{ product: Product; post: BlogPost }> {
  const names = await params;
  const product = findProduct(names.product);
  const post = getPost(names.product, names.post, locale);
  if (!product || !post) notFound();
  return { product, post };
}

export function homeMetadata(locale: Locale): Metadata {
  const isEnglish = locale === "en";
  return pageMetadata({
    title: isEnglish ? DEFAULT_TITLE : `${SITE_NAME}: ${SITE_COPY.bn.homeTitle}`,
    description: isEnglish ? DEFAULT_DESCRIPTION : SITE_COPY.bn.homeText,
    path: "/",
    locale,
  });
}

export async function productMetadata(input: ProductParams, locale: Locale): Promise<Metadata> {
  const { slug, text } = await loadProduct(input);
  const { seoTitle, seoDescription } = text[locale];
  return pageMetadata({
    title: seoTitle,
    description: seoDescription,
    path: `/${slug}`,
    locale,
    image: `/og/${slug}`,
  });
}

export function blogMetadata(locale: Locale): Metadata {
  const { blogTitle, blogText } = SITE_COPY[locale];
  return pageMetadata({ title: `${blogTitle} | ${SITE_NAME}`, description: blogText, path: "/blog", locale });
}

export async function productBlogMetadata(input: ProductParams, locale: Locale): Promise<Metadata> {
  const { slug, name, text } = await loadProduct(input);
  return pageMetadata({
    title: SITE_COPY[locale].guides(name),
    description: `${text[locale].kind}. ${text[locale].short}`,
    path: `/${slug}/blog`,
    locale,
    image: `/og/${slug}`,
  });
}

export async function postMetadata(input: PostParams, locale: Locale): Promise<Metadata> {
  const { product, post } = await loadPost(input, locale);
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/${product.slug}/blog/${post.slug}`,
    locale,
    image: `/og/${product.slug}`,
    published: post.date,
    updated: post.updated,
  });
}

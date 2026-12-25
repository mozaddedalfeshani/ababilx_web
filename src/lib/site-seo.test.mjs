import { describe, expect, test } from "bun:test";

import nextConfig from "../../next.config.ts";
import sitemap from "../app/sitemap.ts";
import { PRODUCTS, findProduct } from "../content/products/index.ts";
import { listPosts } from "./blog/index.ts";
import { toJsonLd } from "./json-ld.ts";
import { blogPostSchema, productPageSchema } from "./page-schema.ts";
import { localePath, pageMetadata } from "./page-metadata.ts";
import { SITE_URL } from "./seo.ts";

const paths = sitemap().map((entry) => entry.url.replace(SITE_URL, "") || "/");

describe("sitemap", () => {
  test("holds every product and post in both languages, once", () => {
    for (const prefix of ["", "/bn"]) {
      for (const { slug } of PRODUCTS) {
        expect(paths).toContain(`${prefix}/${slug}`);
        expect(paths).toContain(`${prefix}/${slug}/blog`);
      }
      for (const post of listPosts()) {
        expect(paths).toContain(`${prefix}/${post.product}/blog/${post.slug}`);
      }
      expect(paths).toContain(`${prefix}/blog`);
    }
    expect(new Set(paths).size).toBe(paths.length);
    expect(paths).not.toContain("/services");
  });
});

describe("page metadata", () => {
  test("each language names itself as canonical and points at the other", () => {
    for (const locale of ["en", "bn"]) {
      const meta = pageMetadata({ title: "T", description: "D", path: "/talk", locale });
      expect(meta.alternates.canonical).toBe(localePath(locale, "/talk"));
      expect(meta.alternates.languages).toEqual({ en: "/talk", bn: "/bn/talk", "x-default": "/talk" });
    }
    expect(localePath("bn", "/")).toBe("/bn");
  });
});

describe("structured data", () => {
  test("cannot close its own script tag", () => {
    expect(toJsonLd({ a: "</script><script>alert(1)" })).not.toContain("<");
  });

  test("a product page describes the app, its place and its questions", () => {
    const product = findProduct("talk");
    const types = productPageSchema(product, "en")["@graph"].map((node) => node["@type"]);
    expect(types).toEqual(["MobileApplication", "BreadcrumbList", "FAQPage"]);
    expect(JSON.stringify(productPageSchema(product, "en"))).not.toMatch(/aggregateRating|"review"/);
  });

  test("a post names its author, dates and app", () => {
    const [post] = listPosts("talk");
    const [article] = blogPostSchema(findProduct("talk"), post, "en")["@graph"];
    expect(article["@type"]).toBe("BlogPosting");
    expect(article.datePublished).toBe(post.date);
    expect(article.about["@id"]).toBe(`${SITE_URL}/talk#app`);
  });
});

test("the old services page moved to the home page", async () => {
  const rule = (await nextConfig.redirects()).find((r) => r.source === "/services");
  expect(rule).toMatchObject({ destination: "/", permanent: true });
});

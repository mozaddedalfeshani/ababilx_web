import { describe, expect, test } from "bun:test";

import { PRODUCTS } from "../../content/products/index.ts";
import { getPost, listPosts, parsePost } from "./index.ts";
import { parseMarkdown, safeHref } from "./markdown.ts";

const posts = listPosts();
const valid = "---\ntitle: T\ndescription: D\ndate: 2026-01-02\nupdated: 2026-01-03\n---\nHello";

describe("blog posts on disk", () => {
  test("every product has at least one post", () => {
    for (const product of PRODUCTS) {
      expect(listPosts(product.slug).length).toBeGreaterThan(0);
    }
  });

  test("every post exists in English and Bangla", () => {
    for (const post of posts) {
      for (const locale of ["en", "bn"]) {
        const found = getPost(post.product, post.slug, locale);
        expect(found).toBeDefined();
        expect(found.title.length).toBeLessThanOrEqual(65);
        expect(found.description.length).toBeGreaterThanOrEqual(70);
        expect(found.description.length).toBeLessThanOrEqual(165);
      }
    }
  });

  test("internal links in posts lead to real pages, in the same language", () => {
    const pages = new Set(PRODUCTS.map((p) => `/${p.slug}`));
    for (const post of posts) pages.add(`/${post.product}/blog/${post.slug}`);
    for (const { product, slug } of posts) {
      for (const locale of ["en", "bn"]) {
        const { body } = getPost(product, slug, locale);
        const links = [...body.matchAll(/\]\((\/[^)]*)\)/g)].map((match) => match[1]);
        expect(links.length).toBeGreaterThan(0);
        for (const link of links) {
          expect(link.startsWith("/bn/")).toBe(locale === "bn");
          expect(pages).toContain(link.replace(/^\/bn/, ""));
        }
      }
    }
  });

  test("an address made to escape the folder finds nothing", () => {
    expect(getPost("..", "package", "en")).toBeUndefined();
    expect(getPost("talk", "../../../package", "en")).toBeUndefined();
  });
});

describe("parsePost", () => {
  test("reads the front matter and the body", () => {
    expect(parsePost(valid)).toEqual({
      title: "T", description: "D", date: "2026-01-02", updated: "2026-01-03", body: "Hello",
    });
  });

  test.each([
    ["no front matter", "Hello"],
    ["a missing title", valid.replace("title: T\n", "")],
    ["a bad date", valid.replace("2026-01-02", "yesterday")],
  ])("refuses %s", (_name, raw) => {
    expect(() => parsePost(raw)).toThrow();
  });
});

describe("markdown", () => {
  test("splits headings, lists, code and paragraphs", () => {
    const blocks = parseMarkdown("One\ntwo\n\n## Head\n\n- a\n- b\n\n1. x\n2. y\n\n```\n<b>\n```");
    expect(blocks.map((block) => block.type)).toEqual(["p", "h2", "ul", "ol", "code"]);
    expect(blocks[0].text).toBe("One two");
    expect(blocks[2].items).toEqual(["a", "b"]);
    expect(blocks[4].text).toBe("<b>");
  });

  test("only safe addresses become links", () => {
    expect(safeHref("/talk")).toBe("/talk");
    expect(safeHref("https://chat.ababilx.com")).toBe("https://chat.ababilx.com");
    for (const bad of ["javascript:alert(1)", "JaVaScRiPt:alert(1)", "//evil.com", "/\\evil.com", "data:text/html,x", "http://a.com"]) {
      expect(safeHref(bad)).toBeNull();
    }
  });
});

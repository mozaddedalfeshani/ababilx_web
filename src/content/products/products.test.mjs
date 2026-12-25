import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import path from "node:path";

import { PRODUCTS, findProduct } from "./index.ts";

const LOCALES = ["en", "bn"];
const slugs = PRODUCTS.map((product) => product.slug);

describe("product catalogue", () => {
  test("lists every product once, on an address no other page uses", () => {
    expect(slugs).toEqual(["talk", "folio-note", "wallet", "guard", "workspace", "paper"]);
    for (const taken of ["blog", "bn", "u", "g", "invite", "privacy-policy"]) {
      expect(slugs).not.toContain(taken);
    }
    expect(findProduct("nope")).toBeUndefined();
    expect(findProduct("constructor")).toBeUndefined();
  });

  test.each(slugs)("%s has its pictures on disk", (slug) => {
    const product = findProduct(slug);
    for (const file of [product.icon, product.bird]) {
      expect(existsSync(path.join("public", file))).toBe(true);
    }
  });

  test.each(slugs)("%s says the same things in English and Bangla", (slug) => {
    const { en, bn } = findProduct(slug).text;
    expect(bn.features.length).toBe(en.features.length);
    expect(bn.faqs.length).toBe(en.faqs.length);
    expect(bn.facts.length).toBe(en.facts.length);
    expect(bn.goodToKnow.length).toBe(en.goodToKnow.length);
    expect(en.features.length).toBeGreaterThanOrEqual(4);
    expect(en.faqs.length).toBeGreaterThanOrEqual(3);
  });

  test.each(slugs)("%s fits in a Google result", (slug) => {
    for (const locale of LOCALES) {
      const text = findProduct(slug).text[locale];
      expect(text.seoTitle.length).toBeLessThanOrEqual(62);
      expect(text.seoDescription.length).toBeGreaterThanOrEqual(80);
      expect(text.seoDescription.length).toBeLessThanOrEqual(160);
    }
  });

  test("titles and descriptions are never shared between pages", () => {
    for (const field of ["seoTitle", "seoDescription", "headline"]) {
      const all = PRODUCTS.flatMap((p) => LOCALES.map((locale) => p.text[locale][field]));
      expect(new Set(all).size).toBe(all.length);
    }
  });
});

describe("claims the site must not make", () => {
  const allText = (slug) => JSON.stringify(findProduct(slug));

  test("Talk's code is private, it has no Linux app and no group calls", () => {
    expect(allText("talk")).not.toMatch(/open[- ]source|ওপেন সোর্স|AGPL|linux|লিনাক্স|group call|গ্রুপ কল/i);
  });

  test("Wallet is not on Google Play yet, so there is no store link", () => {
    expect(findProduct("wallet").actions).toEqual([]);
    expect(allText("wallet")).not.toContain("play.google.com");
  });

  test("Workspace is not called end-to-end encrypted", () => {
    const workspace = findProduct("workspace").text.en;
    expect(workspace.features.map((f) => f.text).join(" ")).not.toMatch(/end-to-end/i);
  });

  test("no page shows invented users or ratings", () => {
    expect(JSON.stringify(PRODUCTS)).not.toMatch(/trusted by|2,000\+|5[- ]star|million users/i);
  });
});

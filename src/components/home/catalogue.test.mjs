import { expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { PRODUCTS } from "../../content/products/index.ts";
import { SITE_COPY } from "../../content/site-copy.ts";
import { platformsFor } from "./platforms.ts";

test("filters include only apps with a matching platform", () => {
  const matches = (platform) => PRODUCTS
    .filter((app) => platformsFor(app).includes(platform))
    .map(({ slug }) => slug);
  expect(matches("android")).toEqual(["talk", "wallet", "guard"]);
  expect(matches("desktop")).toEqual(["talk", "folio-note"]);
  expect(matches("web")).toEqual(["talk", "workspace", "paper"]);
});

test("both catalogues have the same sky assets and translated controls", () => {
  for (const scene of ["day", "sunset", "night"]) {
    expect(existsSync(`public/sky/${scene}.webp`)).toBe(true);
    expect(SITE_COPY.en.scenes[scene]).toBeTruthy();
    expect(SITE_COPY.bn.scenes[scene]).toBeTruthy();
  }
  for (const locale of ["en", "bn"]) {
    for (const platform of ["all", "android", "desktop", "web"]) {
      expect(SITE_COPY[locale].filters[platform]).toBeTruthy();
    }
  }
});

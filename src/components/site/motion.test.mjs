import { expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { Glob } from "bun";

const MOTION_FILE = "src/components/site/motion.css";
const withoutComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, "").trim();

test("all site motion is off for people who asked for less motion", () => {
  expect(existsSync(MOTION_FILE)).toBe(true);
  const css = withoutComments(readFileSync(MOTION_FILE, "utf8"));
  expect(css.startsWith("@media (prefers-reduced-motion: no-preference) {")).toBe(true);

  // The media query must close only at the very end of the file.
  let depth = 0;
  const closedAt = [...css].findIndex((char) => {
    if (char === "{") depth++;
    if (char === "}") depth--;
    return char === "}" && depth === 0;
  });
  expect(closedAt).toBe(css.length - 1);
});

test("no other stylesheet starts an animation of its own", () => {
  for (const file of new Glob("src/components/**/*.css").scanSync()) {
    if (file === MOTION_FILE) continue;
    expect([file, withoutComments(readFileSync(file, "utf8")).match(/@keyframes|animation\s*:/)]).toEqual([file, null]);
  }
});

test("scroll motion never hides content in a browser that cannot run it", () => {
  const css = withoutComments(readFileSync(MOTION_FILE, "utf8"));
  const support = css.indexOf("@supports (animation-timeline: view())");
  expect(support).toBeGreaterThan(0);
  expect(css.indexOf(".rise")).toBeGreaterThan(support);
  expect(css.indexOf(".pop")).toBeGreaterThan(support);
});

test("anything fully on screen is fully visible, even on a page too short to scroll", () => {
  const css = withoutComments(readFileSync(MOTION_FILE, "utf8"));
  const ranges = [...css.matchAll(/animation-range:\s*([^;]+);/g)].map((match) => match[1]);
  expect(ranges.length).toBe(2);
  for (const range of ranges) expect(range).toMatch(/^entry 0% entry \d+%$/);
});

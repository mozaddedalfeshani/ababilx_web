import { expect, test } from "bun:test";

import nextConfig from "../../next.config.ts";

// Spaces were removed on 2026-12-11. Old invite links (/s/<code>) already
// shared must land on the home page, not on a broken invite card or a 404.
test("old Space invite links redirect home", async () => {
  const rules = await nextConfig.redirects();
  const rule = rules.find((r) => r.source === "/s/:path*");
  expect(rule).toBeDefined();
  expect(rule.destination).toBe("/");
  expect(rule.permanent).toBe(true);
});

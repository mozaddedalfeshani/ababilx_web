import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";

import ChildSafetyPage from "../app/child-safety/page.tsx";
import DataDeletionPage from "../app/data-deletion/page.tsx";
import sitemap from "../app/sitemap.ts";

// Google Play checks this page: it must name the app exactly as the store
// listing does, prohibit CSAE in words, and give a contact.
test("the child safety page has what Google Play asks for", () => {
  const html = renderToStaticMarkup(ChildSafetyPage()).replaceAll("&amp;", "&");
  expect(html).toContain("AbabilX - Chat, Calls & Work");
  expect(html).toContain("child sexual abuse and exploitation (CSAE)");
  expect(html).toContain("strictly prohibits");
  expect(html).toContain("mailto:info@ababilx.com");
  expect(html).not.toContain("Privacy questions and requests");
});

test("the page is in the sitemap, and the deletion guides keep their contact", () => {
  expect(sitemap().some((p) => p.url.endsWith("/child-safety"))).toBe(true);
  expect(renderToStaticMarkup(DataDeletionPage())).toContain("Privacy questions and requests");
});

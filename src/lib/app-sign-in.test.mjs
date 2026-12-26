import { existsSync } from "node:fs";

import { expect, test } from "bun:test";

import nextConfig from "../../next.config.ts";
import { googleSignInUrl, signInAppFor, signInProblem } from "./app-sign-in.ts";

const REQUEST = {
  response_type: "code",
  client_id: "ababilx-wallet",
  redirect_uri: "com.mclxwallet.app:/oauth",
  scope: "wallet",
  state: "abc",
  code_challenge: "E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM",
  code_challenge_method: "S256",
};

test("the button carries the app's request to our API and nothing else", () => {
  const url = new URL(googleSignInUrl({ ...REQUEST, error: "cancelled", evil: "1" }));
  expect(url.origin + url.pathname).toBe("https://api.ababilx.com/auth/google");
  expect(Object.fromEntries(url.searchParams)).toEqual({ client: "account", ...REQUEST });
});

test("a repeated value in the link is left out", () => {
  const url = new URL(googleSignInUrl({ ...REQUEST, state: ["a", "b"] }));
  expect(url.searchParams.has("state")).toBe(false);
});

test("the page names only our own apps, never what the link says", () => {
  expect(signInAppFor(REQUEST)?.name).toBe("AbabilX Wallet");
  for (const client_id of ["AbabilX Bank", "constructor", "__proto__", "", undefined, ["ababilx-wallet"]]) {
    expect(signInAppFor({ ...REQUEST, client_id })).toBeNull();
  }
});

test("Folio Note is named, and its own request goes through unchanged", () => {
  const folio = {
    ...REQUEST,
    client_id: "ababilx-folio",
    redirect_uri: "http://127.0.0.1:49999/oauth",
    scope: "folio",
  };
  const app = signInAppFor(folio);
  expect(app?.name).toBe("Folio Note");
  expect(app?.keeps).toContain("Your notes stay on your computer");
  expect(app?.withoutGoogle).not.toContain("phone");
  expect(Object.fromEntries(new URL(googleSignInUrl(folio)).searchParams)).toEqual({ client: "account", ...folio });
});

test("AbabilX Docs is named, and its own request goes through unchanged", () => {
  const docs = {
    ...REQUEST,
    client_id: "ababilx-docs",
    redirect_uri: "https://docs.ababilx.com/auth/callback",
    scope: "docs",
  };
  const app = signInAppFor(docs);
  expect(app?.name).toBe("AbabilX Docs");
  expect(app?.keeps).toContain("Only the notes you share");
  expect(app?.withoutGoogle).toContain("without an account");
  expect(existsSync(new URL(`../../public${app?.icon}`, import.meta.url))).toBe(true);
  expect(Object.fromEntries(new URL(googleSignInUrl(docs)).searchParams)).toEqual({ client: "account", ...docs });
});

test("only known problems are shown", () => {
  expect(signInProblem("cancelled")).toContain("cancelled");
  expect(signInProblem("account_banned")).toContain("cannot sign in");
  expect(signInProblem("call +880 1700 000000")).toBeNull();
  expect(signInProblem("constructor")).toBeNull();
  expect(signInProblem(undefined)).toBeNull();
});

test("the consent page is served by the API under this site's address", async () => {
  expect(await nextConfig.rewrites()).toEqual([
    {
      source: "/auth/oauth/authorize",
      destination: "https://api.ababilx.com/auth/oauth/authorize",
    },
  ]);
});

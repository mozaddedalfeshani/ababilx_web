import { expect, test } from "bun:test";

import { inviteTarget } from "./invite-target.ts";

const PLAY =
  "https://play.google.com/store/apps/details?id=com.ababilx.app&referrer=utm_source%3Dinvite";
const WEB = "https://chat.ababilx.com";

const ANDROID_CHROME =
  "Mozilla/5.0 (Linux; Android 14; SM-A155F) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36";
const ANDROID_FACEBOOK_APP =
  "Mozilla/5.0 (Linux; Android 13; Redmi Note 12 Build/TKQ1) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/130.0 Mobile Safari/537.36 [FB_IAB/FB4A;FBAV/480.0]";
const IPHONE =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1";
const MAC =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15";
const WINDOWS =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

test("Android phones go to the Play Store listing", () => {
  expect(inviteTarget(ANDROID_CHROME)).toBe(PLAY);
  expect(inviteTarget(ANDROID_FACEBOOK_APP)).toBe(PLAY);
});

test("iPhone, computers and unknown devices go to AbabilX Chat web", () => {
  expect(inviteTarget(IPHONE)).toBe(WEB);
  expect(inviteTarget(MAC)).toBe(WEB);
  expect(inviteTarget(WINDOWS)).toBe(WEB);
  expect(inviteTarget("")).toBe(WEB);
  expect(inviteTarget(null)).toBe(WEB);
});

test("the word android alone inside a desktop string is still Android only when it says so", () => {
  expect(inviteTarget("curl/8.0")).toBe(WEB);
  expect(inviteTarget("Mozilla/5.0 (Linux; android 12)")).toBe(PLAY);
});

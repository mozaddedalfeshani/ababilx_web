import { describe, expect, test } from "bun:test";
import { TALK_DESKTOP_COPY } from "../constant/services/talk-desktop-copy.ts";
import { TALK_DESKTOP_MAC_INSTALL_CMD, TALK_DESKTOP_WIN_INSTALL_CMD } from "./talk-desktop-install.ts";

describe("Talk desktop install commands", () => {
  test("match the commands the server returns", () => {
    expect(TALK_DESKTOP_MAC_INSTALL_CMD).toBe(
      "curl -fsSL https://raw.githubusercontent.com/AbabilX/ababilxdesktop/main/install.sh | bash",
    );
    expect(TALK_DESKTOP_WIN_INSTALL_CMD).toBe(
      "irm https://raw.githubusercontent.com/AbabilX/ababilxdesktop/main/install.ps1 | iex",
    );
  });
});

describe("TALK_DESKTOP_COPY", () => {
  const fields = ["badge", "title", "titleAccent", "description", "installLabel", "requirements"];

  test.each(["en", "bn"])("has every field filled in for %s", (locale) => {
    const copy = TALK_DESKTOP_COPY[locale];
    for (const field of fields) {
      expect(copy[field].trim()).not.toBe("");
    }
    expect(copy.highlights.length).toBeGreaterThan(0);
    for (const highlight of copy.highlights) {
      expect(highlight.trim()).not.toBe("");
    }
  });

  test("does not promise a Linux build", () => {
    expect(JSON.stringify(TALK_DESKTOP_COPY)).not.toMatch(/linux|লিনাক্স/i);
  });
});

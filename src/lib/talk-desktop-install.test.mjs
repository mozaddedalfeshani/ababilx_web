import { describe, expect, test } from "bun:test";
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

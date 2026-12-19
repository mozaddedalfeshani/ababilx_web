import { describe, expect, test } from "bun:test";
import { formatDownloadSize, parseFolioNoteManifest } from "./folio-note-release.ts";

describe("parseFolioNoteManifest", () => {
  test("parses valid manifest and rebuilds download URLs strictly under R2 base", () => {
    const parsed = parseFolioNoteManifest({
      version: "0.0.2-beta",
      notes: "Added DOCX preview.",
      pub_date: "2026-12-19T10:27:06.430Z",
      platforms: {
        "darwin-aarch64": {
          url_dmg: "https://evil.example/hijack/Folio-Note-0.0.2-beta-darwin-aarch64.dmg",
          size: 33176617,
        },
        "windows-x86_64": {
          url_installer: "https://assetsbox.ababilx.com/folio-note/v0.0.2-beta/Folio-Note-0.0.2-beta-windows-x86_64-setup.exe",
          size: 69507574,
        },
      },
    });

    expect(parsed.version).toBe("0.0.2-beta");
    expect(parsed.notes).toBe("Added DOCX preview.");
    expect(parsed.macArmDmg).toEqual({
      url: "https://assetsbox.ababilx.com/folio-note/v0.0.2-beta/Folio-Note-0.0.2-beta-darwin-aarch64.dmg",
      sizeBytes: 33176617,
    });
    expect(parsed.windowsExe).toEqual({
      url: "https://assetsbox.ababilx.com/folio-note/v0.0.2-beta/Folio-Note-0.0.2-beta-windows-x86_64-setup.exe",
      sizeBytes: 69507574,
    });
    expect(parsed.macIntelDmg).toBeNull();
  });

  test("rejects invalid version or path traversal filenames", () => {
    expect(parseFolioNoteManifest({ version: "../evil" }).version).toBeNull();
    expect(parseFolioNoteManifest(null).version).toBeNull();

    const withBadFile = parseFolioNoteManifest({
      version: "0.0.2-beta",
      platforms: {
        "darwin-aarch64": { url_dmg: "https://assetsbox.ababilx.com/..%2Fbad" },
        "windows-x86_64": { url_installer: "https://assetsbox.ababilx.com/a..b.exe" },
      },
    });
    expect(withBadFile.macArmDmg).toBeNull();
    expect(withBadFile.windowsExe).toBeNull();
  });
});

describe("formatDownloadSize", () => {
  test("formats megabytes cleanly and handles missing sizes", () => {
    expect(formatDownloadSize(33176617)).toBe("31.6 MB");
    expect(formatDownloadSize(null)).toBeNull();
    expect(formatDownloadSize(0)).toBeNull();
  });
});

const FOLIO_NOTE_R2_BASE = "https://assetsbox.ababilx.com/folio-note";
const MANIFEST_URL = `${FOLIO_NOTE_R2_BASE}/latest.json`;
const FETCH_TIMEOUT_MS = 3500;
const REVALIDATE_SECONDS = 300;

const VERSION_PATTERN = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;
const SAFE_FILENAME_PATTERN = /^[A-Za-z0-9._-]+$/;

export const FOLIO_NOTE_MAC_INSTALL_CMD = `curl -fsSL ${FOLIO_NOTE_R2_BASE}/install.sh | bash`;
export const FOLIO_NOTE_WIN_INSTALL_CMD = `irm ${FOLIO_NOTE_R2_BASE}/install.ps1 | iex`;

export interface PlatformDownload {
  url: string;
  sizeBytes: number | null;
}

export interface FolioNoteRelease {
  version: string | null;
  notes: string | null;
  pubDate: string | null;
  macArmDmg: PlatformDownload | null;
  macIntelDmg: PlatformDownload | null;
  windowsExe: PlatformDownload | null;
}

const EMPTY_RELEASE: FolioNoteRelease = {
  version: null,
  notes: null,
  pubDate: null,
  macArmDmg: null,
  macIntelDmg: null,
  windowsExe: null,
};

function safeFileName(rawUrl: unknown): string | null {
  if (typeof rawUrl !== "string") return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  const withoutQuery = trimmed.split(/[?#]/, 1)[0] ?? "";
  const baseName = withoutQuery.split("/").pop() ?? "";
  if (!baseName || baseName === "." || baseName === ".." || baseName.includes("..")) {
    return null;
  }
  return SAFE_FILENAME_PATTERN.test(baseName) ? baseName : null;
}

function buildDownload(
  version: string,
  entry: Record<string, unknown> | undefined,
  urlKey: "url_dmg" | "url_installer",
): PlatformDownload | null {
  if (!entry) return null;
  const fileName = safeFileName(entry[urlKey]);
  if (!fileName) return null;
  const size = typeof entry.size === "number" && Number.isFinite(entry.size) && entry.size > 0
    ? entry.size
    : null;
  return {
    url: `${FOLIO_NOTE_R2_BASE}/v${version}/${fileName}`,
    sizeBytes: size,
  };
}

/** Validates remote latest.json and rebuilds every download URL strictly under the R2 base. */
export function parseFolioNoteManifest(raw: unknown): FolioNoteRelease {
  if (!raw || typeof raw !== "object") return EMPTY_RELEASE;
  const data = raw as Record<string, unknown>;
  const version = typeof data.version === "string" ? data.version.trim() : "";
  if (!VERSION_PATTERN.test(version)) return EMPTY_RELEASE;

  const platforms =
    data.platforms && typeof data.platforms === "object"
      ? (data.platforms as Record<string, Record<string, unknown> | undefined>)
      : {};

  return {
    version,
    notes: typeof data.notes === "string" && data.notes.trim() ? data.notes.trim() : null,
    pubDate: typeof data.pub_date === "string" && data.pub_date.trim() ? data.pub_date.trim() : null,
    macArmDmg: buildDownload(version, platforms["darwin-aarch64"], "url_dmg"),
    macIntelDmg: buildDownload(version, platforms["darwin-x86_64"], "url_dmg"),
    windowsExe: buildDownload(version, platforms["windows-x86_64"], "url_installer"),
  };
}

export function formatDownloadSize(bytes: number | null): string | null {
  if (!bytes || !Number.isFinite(bytes) || bytes <= 0) return null;
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

/** Fetches the latest Folio Note release manifest from R2 with timeout and safe fallback. */
export async function fetchFolioNoteRelease(): Promise<FolioNoteRelease> {
  try {
    const response = await fetch(MANIFEST_URL, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!response.ok) return EMPTY_RELEASE;
    const json: unknown = await response.json();
    return parseFolioNoteManifest(json);
  } catch {
    return EMPTY_RELEASE;
  }
}

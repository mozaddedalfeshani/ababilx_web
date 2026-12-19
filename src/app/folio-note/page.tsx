import type { Metadata } from "next";

import FolioNoteClient from "@/components/services/folio-note-client";
import { fetchFolioNoteRelease } from "@/lib/folio-note-release";
import {
  buildPageMetadata,
  FOLIO_NOTE_NAME,
  FOLIO_NOTE_REPO_URL,
  FOLIO_NOTE_URL,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `${FOLIO_NOTE_NAME} — Offline Notes & Local MCP`,
  description:
    "Folio Note is an offline-first note app by AbabilX for people and their own AI agents. Stored locally in SQLite with Arc-style spaces, built-in PDF/Excel/Word (.docx)/image viewers, interactive file map, and a local MCP server.",
  path: "/folio-note",
});

function FolioNoteStructuredData({ version }: { version: string | null }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: FOLIO_NOTE_NAME,
    applicationCategory: "ProductivityApplication",
    operatingSystem: "macOS, Windows",
    softwareVersion: version ?? undefined,
    url: FOLIO_NOTE_URL,
    downloadUrl: FOLIO_NOTE_URL,
    codeRepository: FOLIO_NOTE_REPO_URL,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@id": `${SITE_URL}/#organization`, name: SITE_NAME },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default async function FolioNotePage() {
  const release = await fetchFolioNoteRelease();

  return (
    <>
      <FolioNoteStructuredData version={release.version} />
      <FolioNoteClient release={release} />
    </>
  );
}

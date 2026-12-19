import type { Metadata } from "next";

import ServicesPageClient from "@/components/services/services-page-client";
import { fetchFolioNoteRelease } from "@/lib/folio-note-release";
import { buildPageMetadata, FOLIO_NOTE_NAME, SITE_NAME } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Services & Projects",
  description: `Explore everything built by ${SITE_NAME}: ${FOLIO_NOTE_NAME} (offline notes for people and AI agents), AbabilX Chat (end-to-end encrypted messenger), AbabilX Workspace, and AbabilX Paper.`,
  path: "/services",
});

export default async function ServicesPage() {
  const release = await fetchFolioNoteRelease();
  return <ServicesPageClient release={release} />;
}

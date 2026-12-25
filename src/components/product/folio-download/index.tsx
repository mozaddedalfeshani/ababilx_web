import type { Locale } from "@/content/products";
import { SITE_COPY } from "@/content/site-copy";
import {
  FOLIO_NOTE_MAC_INSTALL_CMD,
  FOLIO_NOTE_WIN_INSTALL_CMD,
  formatDownloadSize,
  type FolioNoteRelease,
} from "@/lib/folio-note-release";
import InstallCommand from "../install-command";
import styles from "./folio-download.module.css";

interface FolioDownloadProps {
  release: FolioNoteRelease;
  locale: Locale;
}

/** Folio Note's newest files, read from the release list. The commands work even when the list is down. */
export default function FolioDownload({ release, locale }: FolioDownloadProps) {
  const copy = SITE_COPY[locale];
  const downloads = [
    { label: "Mac (Apple Silicon)", file: release.macArmDmg },
    { label: "Mac (Intel)", file: release.macIntelDmg },
    { label: "Windows (64-bit)", file: release.windowsExe },
  ];

  return (
    <section id="download" className={`wrap ${styles.download}`}>
      <h2>{copy.downloadTitle}</h2>
      {release.version && <p>{copy.latest}: {release.version}</p>}
      <div className={styles.buttons}>
        {downloads.map(({ label, file }) => file && (
          <a key={label} href={file.url} className="button">
            {[label, formatDownloadSize(file.sizeBytes)].filter(Boolean).join(", ")}
          </a>
        ))}
      </div>
      <p>{copy.installText}</p>
      <InstallCommand
        macCommand={FOLIO_NOTE_MAC_INSTALL_CMD}
        windowsCommand={FOLIO_NOTE_WIN_INSTALL_CMD}
        copyLabel={copy.copy}
        copiedLabel={copy.copied}
      />
      {release.notes && (
        <div lang="en" className={styles.notes}>
          <h3 lang={locale}>{copy.whatsNew}</h3>
          <p>{release.notes}</p>
        </div>
      )}
    </section>
  );
}

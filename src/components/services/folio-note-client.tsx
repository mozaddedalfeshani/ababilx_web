"use client";

import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import { heroSans, heroSerif } from "@/components/home/hero/fonts";
import { HomeLocaleProvider, useHomeLocale } from "@/components/home/shared/use-home-locale";
import { getServicesCopy } from "@/constant/services/copy";
import {
  FOLIO_NOTE_MAC_INSTALL_CMD,
  FOLIO_NOTE_WIN_INSTALL_CMD,
  formatDownloadSize,
  type FolioNoteRelease,
} from "@/lib/folio-note-release";
import { FOLIO_NOTE_REPO_URL } from "@/lib/seo";
import InstallCommandBox from "./install-command-box";
import ServicesHeader from "./services-header";
import "./services.css";

function FolioNoteContent({ release }: { release: FolioNoteRelease }) {
  const { locale, setLocale } = useHomeLocale();
  const copy = getServicesCopy(locale);
  const fn = copy.folioNote;

  const macArmSize = formatDownloadSize(release.macArmDmg?.sizeBytes ?? null);
  const macIntelSize = formatDownloadSize(release.macIntelDmg?.sizeBytes ?? null);
  const winSize = formatDownloadSize(release.windowsExe?.sizeBytes ?? null);

  return (
    <div lang={locale} className={`sv-shell ${heroSans.variable} ${heroSerif.variable}`}>
      <div className="sv-grain" aria-hidden="true" />
      <div className="sv-container">
        <ServicesHeader active="folio-note" locale={locale} onLocaleChange={setLocale} copy={copy.nav} />

        <main className="sv-main">
          <div className="sv-back-row">
            <Link href="/services" className="sv-inline-link">
              <ArrowLeft size={15} aria-hidden="true" />
              <span>{fn.backToServices}</span>
            </Link>
          </div>

          <section className="sv-hero">
            <div className="sv-featured-meta">
              <span className="sv-eyebrow">{fn.eyebrow}</span>
              <span className="sv-pill sv-pill-accent">
                {release.version ? `${copy.latestRelease} v${release.version}` : copy.betaFallback}
              </span>
            </div>
            <h1 className="sv-title">
              {fn.title} <em>{fn.titleAccent}</em>
            </h1>
            <p className="sv-subtitle">{fn.subtitle}</p>
          </section>

          <section className="sv-featured" aria-labelledby="download-heading">
            <h2 id="download-heading" className="sv-section-heading sv-section-heading-tight">
              {fn.downloadsHeading}
            </h2>

            <div className="sv-actions">
              {release.macArmDmg && (
                <a href={release.macArmDmg.url} className="sv-btn sv-btn-solid">
                  <Download size={15} aria-hidden="true" />
                  <span>
                    {copy.downloadMac}
                    {macArmSize ? ` · ${macArmSize}` : ""}
                  </span>
                </a>
              )}
              {release.macIntelDmg && (
                <a href={release.macIntelDmg.url} className="sv-btn sv-btn-ghost">
                  <Download size={15} aria-hidden="true" />
                  <span>
                    {copy.downloadMacIntel}
                    {macIntelSize ? ` · ${macIntelSize}` : ""}
                  </span>
                </a>
              )}
              {release.windowsExe && (
                <a href={release.windowsExe.url} className="sv-btn sv-btn-solid">
                  <Download size={15} aria-hidden="true" />
                  <span>
                    {copy.downloadWin}
                    {winSize ? ` · ${winSize}` : ""}
                  </span>
                </a>
              )}
              <a
                href={FOLIO_NOTE_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="sv-btn sv-btn-ghost"
              >
                <FaGithub aria-hidden="true" className="sv-btn-icon" />
                <span>{copy.sourceCode}</span>
              </a>
            </div>

            <div className="sv-folio-install-wrap">
              <InstallCommandBox
                label={copy.installLabel}
                macCommand={FOLIO_NOTE_MAC_INSTALL_CMD}
                winCommand={FOLIO_NOTE_WIN_INSTALL_CMD}
                macTab={copy.macTab}
                winTab={copy.winTab}
                copyLabel={copy.copyLabel}
                copiedLabel={copy.copiedLabel}
              />
            </div>

            {release.notes && (
              <div className="sv-release-note">
                <span className="sv-release-note-label">
                  {fn.whatsNewLabel} {release.version ? `v${release.version}` : ""}
                </span>
                <p>{release.notes}</p>
              </div>
            )}

            <p className="sv-unsigned-note">{fn.unsignedNote}</p>
          </section>

          <section className="sv-section" aria-labelledby="features-heading">
            <h2 id="features-heading" className="sv-section-heading">
              {fn.featuresHeading}
            </h2>

            <div className="sv-grid">
              {fn.features.map((feature) => (
                <article key={feature.title} className="sv-card">
                  <h3 className="sv-card-title">{feature.title}</h3>
                  <p className="sv-card-desc">{feature.description}</p>
                </article>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default function FolioNoteClient({ release }: { release: FolioNoteRelease }) {
  return (
    <HomeLocaleProvider>
      <FolioNoteContent release={release} />
    </HomeLocaleProvider>
  );
}

"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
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
import TalkDesktopSection from "./talk-desktop-section";
import "./services.css";

function ServicesContent({ release }: { release: FolioNoteRelease }) {
  const { locale, setLocale } = useHomeLocale();
  const copy = getServicesCopy(locale);

  const macSize = formatDownloadSize(release.macArmDmg?.sizeBytes ?? null);
  const winSize = formatDownloadSize(release.windowsExe?.sizeBytes ?? null);

  return (
    <div lang={locale} className={`sv-shell ${heroSans.variable} ${heroSerif.variable}`}>
      <div className="sv-grain" aria-hidden="true" />
      <div className="sv-container">
        <ServicesHeader active="services" locale={locale} onLocaleChange={setLocale} copy={copy.nav} />

        <main className="sv-main">
          <section className="sv-hero">
            <span className="sv-eyebrow">{copy.hero.eyebrow}</span>
            <h1 className="sv-title">
              {copy.hero.title} <em>{copy.hero.titleAccent}</em>
            </h1>
            <p className="sv-subtitle">{copy.hero.subtitle}</p>
          </section>

          <section className="sv-featured" aria-labelledby="folio-note-heading">
            <div className="sv-featured-top">
              <div className="sv-featured-meta">
                <span className="sv-pill sv-pill-accent">{copy.featuredLabel}</span>
                <span className="sv-pill">
                  {release.version ? `${copy.latestRelease} v${release.version}` : copy.betaFallback}
                </span>
              </div>
              <Link href="/folio-note" className="sv-inline-link">
                <span>{copy.viewDetails}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="sv-featured-grid">
              <div className="sv-featured-body">
                <h2 id="folio-note-heading" className="sv-featured-title">
                  Folio <em>Note</em>
                </h2>
                <p className="sv-featured-desc">{copy.folioNote.subtitle}</p>

                <ul className="sv-bullets">
                  {copy.folioNote.features.slice(0, 4).map((feature) => (
                    <li key={feature.title}>{feature.title}</li>
                  ))}
                </ul>

                <div className="sv-actions">
                  <Link href="/folio-note" className="sv-btn sv-btn-solid">
                    <span>{copy.viewDetails}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                  {release.macArmDmg && (
                    <a href={release.macArmDmg.url} className="sv-btn sv-btn-ghost">
                      <Download size={15} aria-hidden="true" />
                      <span>
                        {copy.downloadMac}
                        {macSize ? ` · ${macSize}` : ""}
                      </span>
                    </a>
                  )}
                  {release.windowsExe && (
                    <a href={release.windowsExe.url} className="sv-btn sv-btn-ghost">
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
              </div>

              <div className="sv-featured-side">
                <InstallCommandBox
                  label={copy.installLabel}
                  macCommand={FOLIO_NOTE_MAC_INSTALL_CMD}
                  winCommand={FOLIO_NOTE_WIN_INSTALL_CMD}
                  macTab={copy.macTab}
                  winTab={copy.winTab}
                  copyLabel={copy.copyLabel}
                  copiedLabel={copy.copiedLabel}
                />
                {release.notes && (
                  <div className="sv-release-note">
                    <span className="sv-release-note-label">
                      {copy.folioNote.whatsNewLabel} {release.version ? `v${release.version}` : ""}
                    </span>
                    <p>{release.notes}</p>
                  </div>
                )}
              </div>
            </div>
          </section>

          <TalkDesktopSection locale={locale} copy={copy} />

          <section className="sv-section" aria-labelledby="all-projects-heading">
            <h2 id="all-projects-heading" className="sv-section-heading">
              {copy.allProjectsHeading}
            </h2>

            <div className="sv-grid">
              {copy.otherServices.map((service) => (
                <article key={service.id} className="sv-card">
                  <div className="sv-card-top">
                    <span className="sv-card-category">{service.category}</span>
                    <span className="sv-pill">{service.badge}</span>
                  </div>
                  <h3 className="sv-card-title">{service.name}</h3>
                  <p className="sv-card-desc">{service.summary}</p>
                  <ul className="sv-bullets sv-bullets-compact">
                    {service.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="sv-card-actions">
                    {service.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        className={`sv-btn ${link.primary ? "sv-btn-solid" : "sv-btn-ghost"} sv-btn-sm`}
                      >
                        <span>{link.label}</span>
                        {link.external && <ArrowUpRight size={14} aria-hidden="true" />}
                      </a>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default function ServicesPageClient({ release }: { release: FolioNoteRelease }) {
  return (
    <HomeLocaleProvider>
      <ServicesContent release={release} />
    </HomeLocaleProvider>
  );
}

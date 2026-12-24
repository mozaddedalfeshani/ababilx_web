import type { HomeLocale } from "@/constant/home/copy";
import type { ServicesCopy } from "@/constant/services/copy";
import { TALK_DESKTOP_COPY } from "@/constant/services/talk-desktop-copy";
import { TALK_DESKTOP_MAC_INSTALL_CMD, TALK_DESKTOP_WIN_INSTALL_CMD } from "@/lib/talk-desktop-install";
import InstallCommandBox from "./install-command-box";

interface TalkDesktopSectionProps {
  locale: HomeLocale;
  copy: ServicesCopy;
}

export default function TalkDesktopSection({ locale, copy }: TalkDesktopSectionProps) {
  const talk = TALK_DESKTOP_COPY[locale];

  return (
    <section className="sv-featured" aria-labelledby="talk-desktop-heading">
      <div className="sv-featured-top">
        <div className="sv-featured-meta">
          <span className="sv-pill sv-pill-accent">{talk.badge}</span>
        </div>
      </div>

      <div className="sv-featured-grid">
        <div className="sv-featured-body">
          <h2 id="talk-desktop-heading" className="sv-featured-title">
            {talk.title} <em>{talk.titleAccent}</em>
          </h2>
          <p className="sv-featured-desc">{talk.description}</p>

          <ul className="sv-bullets">
            {talk.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>

        <div className="sv-featured-side">
          <InstallCommandBox
            label={talk.installLabel}
            macCommand={TALK_DESKTOP_MAC_INSTALL_CMD}
            winCommand={TALK_DESKTOP_WIN_INSTALL_CMD}
            macTab={copy.macTab}
            winTab={copy.winTab}
            copyLabel={copy.copyLabel}
            copiedLabel={copy.copiedLabel}
          />
          <p className="sv-unsigned-note">{talk.requirements}</p>
        </div>
      </div>
    </section>
  );
}

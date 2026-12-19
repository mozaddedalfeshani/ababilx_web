"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

import { FOLIO_NOTE_MAC_INSTALL_CMD, FOLIO_NOTE_WIN_INSTALL_CMD } from "@/lib/folio-note-release";

interface InstallCommandBoxProps {
  label: string;
  macTab: string;
  winTab: string;
  copyLabel: string;
  copiedLabel: string;
}

type OsTab = "mac" | "win";

export default function InstallCommandBox({
  label,
  macTab,
  winTab,
  copyLabel,
  copiedLabel,
}: InstallCommandBoxProps) {
  const [os, setOs] = useState<OsTab>("mac");
  const [copied, setCopied] = useState(false);

  const command = os === "mac" ? FOLIO_NOTE_MAC_INSTALL_CMD : FOLIO_NOTE_WIN_INSTALL_CMD;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="sv-install">
      <div className="sv-install-top">
        <span className="sv-install-label">
          <Terminal size={13} aria-hidden="true" />
          {label}
        </span>
        <div className="sv-os-tabs" role="tablist" aria-label="Operating system">
          <button
            type="button"
            role="tab"
            aria-selected={os === "mac"}
            className={`sv-os-tab${os === "mac" ? " sv-os-tab-active" : ""}`}
            onClick={() => {
              setOs("mac");
              setCopied(false);
            }}
          >
            {macTab}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={os === "win"}
            className={`sv-os-tab${os === "win" ? " sv-os-tab-active" : ""}`}
            onClick={() => {
              setOs("win");
              setCopied(false);
            }}
          >
            {winTab}
          </button>
        </div>
      </div>

      <div className="sv-install-row">
        <code className="sv-install-code">{command}</code>
        <button type="button" className="sv-copy-btn" onClick={handleCopy}>
          {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
          <span>{copied ? copiedLabel : copyLabel}</span>
        </button>
      </div>
    </div>
  );
}

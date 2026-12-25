"use client";

import { useState } from "react";

import styles from "./install-command.module.css";

interface InstallCommandProps {
  macCommand: string;
  windowsCommand: string;
  copyLabel: string;
  copiedLabel: string;
}

const COPIED_MESSAGE_MS = 1800;

/** One install command per system, each with a copy button. Both are always visible. */
export default function InstallCommand({
  macCommand,
  windowsCommand,
  copyLabel,
  copiedLabel,
}: InstallCommandProps) {
  const [copiedSystem, setCopiedSystem] = useState<string | null>(null);
  const commands = [
    { system: "Mac (Terminal)", command: macCommand },
    { system: "Windows (PowerShell)", command: windowsCommand },
  ];

  async function copy(system: string, command: string) {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedSystem(system);
      window.setTimeout(() => setCopiedSystem(null), COPIED_MESSAGE_MS);
    } catch {
      // Copying can be blocked by the browser; the command stays on screen to select by hand.
      setCopiedSystem(null);
    }
  }

  return (
    <div className={styles.list}>
      {commands.map(({ system, command }) => (
        <div key={system} className={styles.item}>
          <span>{system}</span>
          <code>{command}</code>
          <button type="button" onClick={() => copy(system, command)} aria-label={`${copyLabel}: ${system}`}>
            <span aria-live="polite">{copiedSystem === system ? copiedLabel : copyLabel}</span>
          </button>
        </div>
      ))}
    </div>
  );
}

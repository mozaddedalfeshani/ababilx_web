"use client";

import Image from "next/image";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";

import type { HomeLocale } from "@/constant/home/copy";
import type { ServicesCopy } from "@/constant/services/copy";
import { GITHUB_ORG_URL } from "@/lib/seo";

interface ServicesHeaderProps {
  active: "services" | "folio-note";
  locale: HomeLocale;
  onLocaleChange: (next: HomeLocale) => void;
  copy: ServicesCopy["nav"];
}

export default function ServicesHeader({
  active,
  locale,
  onLocaleChange,
  copy,
}: ServicesHeaderProps) {
  return (
    <header className="sv-header">
      <Link href="/" className="sv-logo" aria-label="AbabilX Home">
        <Image src="/company-icon.png" alt="" width={22} height={22} className="sv-logo-mark" priority />
        <span>
          Ababil<span className="sv-logo-suffix">X</span>
        </span>
      </Link>

      <nav className="sv-nav" aria-label="Primary">
        <Link href="/" className="sv-nav-link">
          {copy.home}
        </Link>
        <Link
          href="/services"
          className={`sv-nav-link${active === "services" ? " sv-nav-link-active" : ""}`}
        >
          {copy.services}
        </Link>
      </nav>

      <div className="sv-header-right">
        <button
          type="button"
          className="sv-locale-btn"
          onClick={() => onLocaleChange(locale === "en" ? "bn" : "en")}
          aria-label="Switch language"
        >
          {locale === "en" ? "বাংলা" : "EN"}
        </button>

        <a
          href={GITHUB_ORG_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="sv-btn sv-btn-solid sv-btn-sm"
        >
          <FaGithub aria-hidden="true" className="sv-btn-icon" />
          <span>{copy.github}</span>
        </a>
      </div>
    </header>
  );
}

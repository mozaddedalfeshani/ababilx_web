import Image from "next/image";
import Link from "next/link";

import type { Locale } from "@/content/products";
import { SITE_COPY } from "@/content/site-copy";
import { localePath } from "@/lib/page-metadata";
import { SITE_NAME } from "@/lib/seo";
import styles from "./site-header.module.css";

interface SiteHeaderProps {
  locale: Locale;
  path: string;
}

export default function SiteHeader({ locale, path }: SiteHeaderProps) {
  const copy = SITE_COPY[locale];
  const otherLocale: Locale = locale === "en" ? "bn" : "en";

  return (
    <header className={`wrap ${styles.header}`}>
      <Link href={localePath(locale, "/")} className={styles.brand}>
        <Image src="/company-mark.png" alt="" width={34} height={35} priority />
        <span translate="no">{SITE_NAME}</span>
      </Link>
      <nav className={styles.nav} aria-label={SITE_NAME}>
        <Link href={`${localePath(locale, "/")}#apps`}>{copy.apps}</Link>
        <Link href={localePath(locale, "/blog")}>{copy.blog}</Link>
        <Link href={localePath(otherLocale, path)} hrefLang={otherLocale} lang={otherLocale}>
          {copy.otherLanguage}
        </Link>
      </nav>
    </header>
  );
}

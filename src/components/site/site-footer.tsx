import Image from "next/image";
import Link from "next/link";

import { PRODUCTS, type Locale } from "@/content/products";
import { SITE_COPY } from "@/content/site-copy";
import { localePath } from "@/lib/page-metadata";
import { CONTACT_EMAIL, GITHUB_ORG_URL, SITE_NAME } from "@/lib/seo";
import styles from "./site-footer.module.css";

export default function SiteFooter({ locale }: { locale: Locale }) {
  const copy = SITE_COPY[locale];

  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.columns}`}>
        <div className={styles.brand}>
          <Image src="/company-mark.png" alt="" width={56} height={58} />
          <strong translate="no">{SITE_NAME}</strong>
        </div>
        <nav aria-label={copy.apps}>
          <h2>{copy.apps}</h2>
          {PRODUCTS.map(({ slug, name }) => (
            <Link key={slug} href={localePath(locale, `/${slug}`)}>{name}</Link>
          ))}
        </nav>
        <nav aria-label={copy.blog}>
          <h2>{copy.blog}</h2>
          <Link href={localePath(locale, "/blog")}>{copy.allPosts}</Link>
          {PRODUCTS.map(({ slug, name }) => (
            <Link key={slug} href={localePath(locale, `/${slug}/blog`)}>{copy.guides(name)}</Link>
          ))}
        </nav>
        <nav aria-label={copy.contact}>
          <h2>{copy.contact}</h2>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <a href={GITHUB_ORG_URL} rel="noopener">GitHub</a>
          {copy.legal.map(({ href, label }) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}

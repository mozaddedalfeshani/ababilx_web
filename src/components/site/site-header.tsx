import { ArrowUpRight, ChevronDown, Globe2, Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { PRODUCTS, type Locale } from "@/content/products";
import { SITE_COPY } from "@/content/site-copy";
import { localePath } from "@/lib/page-metadata";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/seo";
import NavigationMenu from "./navigation-menu";
import styles from "./site-header.module.css";

interface SiteHeaderProps {
  locale: Locale;
  path: string;
}

export default function SiteHeader({ locale, path }: SiteHeaderProps) {
  const copy = SITE_COPY[locale];
  const otherLocale = locale === "en" ? "bn" : "en";
  const home = localePath(locale, "/");
  const links = (
    <>
      <Link href={localePath(locale, "/blog")}>{copy.blog}</Link>
      <Link href={`${home}#about`}>{copy.about}</Link>
    </>
  );
  const contact = (
    <a className={styles.contact} href={`mailto:${CONTACT_EMAIL}`}>
      {copy.getInTouch} <ArrowUpRight size={17} aria-hidden />
    </a>
  );

  return (
    <header className={styles.header} data-home={path === "/"}>
      <div className={`wrap ${styles.bar}`}>
        <Link href={home} className={styles.brand}>
          <Image src="/company-mark.png" alt="" width={38} height={39} priority />
          <span translate="no">{SITE_NAME}</span>
        </Link>
        <nav className={styles.nav} aria-label={SITE_NAME}>
          <NavigationMenu
            trigger={
              <>
                <span className={styles.desktop}>{copy.apps} <ChevronDown size={16} aria-hidden /></span>
                <span className={styles.mobile}><Menu size={23} aria-hidden />{copy.menu}</span>
              </>
            }
          >
            <Link className={styles.all} href={`${home}#apps`}>
              {copy.catalogue} <ArrowUpRight size={17} aria-hidden />
            </Link>
            {PRODUCTS.map(({ slug, name, bird }) => (
              <Link key={slug} href={localePath(locale, `/${slug}`)} data-product={slug}>
                <Image src={bird} width={34} height={32} alt="" />{name}
              </Link>
            ))}
            <div className={styles.extras}>{links}{contact}</div>
          </NavigationMenu>
          {links}
        </nav>
        <div className={styles.tools}>
          <Link className={styles.language} href={localePath(otherLocale, path)} hrefLang={otherLocale} lang={otherLocale}>
            <Globe2 size={18} aria-hidden />{copy.otherLanguage}
          </Link>
          {contact}
        </div>
      </div>
    </header>
  );
}

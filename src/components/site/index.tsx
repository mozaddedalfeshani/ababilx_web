import type { ReactNode } from "react";

import type { Locale } from "@/content/products";
import { SITE_COPY } from "@/content/site-copy";
import { siteBanglaFont, siteFont } from "./fonts";
import SiteFooter from "./site-footer";
import SiteHeader from "./site-header";
import "./theme.css";
import "./motion.css";

interface SiteShellProps {
  locale: Locale;
  /** English address of this page, so the language link opens the same page. */
  path: string;
  children: ReactNode;
}

/** Header, footer, fonts and colours around every public page. */
export default function SiteShell({ locale, path, children }: SiteShellProps) {
  return (
    <div lang={locale} className={`site ${siteFont.variable} ${siteBanglaFont.variable}`}>
      <a href="#content" className="sr-only focus:not-sr-only">
        {SITE_COPY[locale].skip}
      </a>
      <SiteHeader locale={locale} path={path} />
      <main id="content">{children}</main>
      <SiteFooter locale={locale} />
    </div>
  );
}

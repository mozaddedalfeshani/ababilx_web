import { ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";

import SiteShell from "@/components/site";
import PostList from "@/components/site/post-list";
import ProductTile from "@/components/site/product-tile";
import { PRODUCTS, type Locale } from "@/content/products";
import { SITE_COPY } from "@/content/site-copy";
import { listPosts } from "@/lib/blog";
import { toJsonLd } from "@/lib/json-ld";
import { localePath } from "@/lib/page-metadata";
import { homePageSchema } from "@/lib/page-schema";
import { CONTACT_EMAIL } from "@/lib/seo";
import Catalogue from "./catalogue";
import styles from "./home.module.css";
import ProductArea from "./product-area";
import Sky from "./sky";

export default function HomePage({ locale }: { locale: Locale }) {
  const copy = SITE_COPY[locale];

  return (
    <SiteShell locale={locale} path="/">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(homePageSchema(locale)) }}
      />
      <Sky locale={locale} />
      <Catalogue
        locale={locale}
        apps={PRODUCTS.map((product) => ({
          slug: product.slug,
          name: product.name,
          operatingSystem: product.operatingSystem,
          tile: <ProductTile product={product} locale={locale} />,
          preview: <ProductArea product={product} locale={locale} />,
        }))}
      />

      <section className={`wrap ${styles.section}`}>
        <div className={styles.heading}>
          <h2>{copy.blogTitle}</h2>
          <Link className={styles.link} href={localePath(locale, "/blog")}>
            {copy.allPosts} <ArrowUpRight size={18} aria-hidden />
          </Link>
        </div>
        <PostList posts={listPosts(undefined, locale).slice(0, 3)} locale={locale} />
      </section>

      <section id="about" className={styles.about}>
        <div className="wrap">
          <h2>{copy.aboutTitle}</h2>
          <p>{copy.aboutText}</p>
          <a className={styles.link} href={`mailto:${CONTACT_EMAIL}`}>
            <Mail size={18} aria-hidden />{CONTACT_EMAIL}
          </a>
        </div>
      </section>
    </SiteShell>
  );
}

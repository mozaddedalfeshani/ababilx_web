import Image from "next/image";

import PostList from "@/components/site/post-list";
import ProductTile from "@/components/site/product-tile";
import SiteShell from "@/components/site";
import { PRODUCTS, type Locale } from "@/content/products";
import { SITE_COPY } from "@/content/site-copy";
import { listPosts } from "@/lib/blog";
import { toJsonLd } from "@/lib/json-ld";
import { homePageSchema } from "@/lib/page-schema";
import ProductArea from "./product-area";
import styles from "./home.module.css";

export default function HomePage({ locale }: { locale: Locale }) {
  const copy = SITE_COPY[locale];

  return (
    <SiteShell locale={locale} path="/">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(homePageSchema(locale)) }}
      />

      <section className={`wrap ${styles.hero}`}>
        <div className={styles.intro}>
          <h1>{copy.homeTitle}</h1>
          <p>{copy.homeText}</p>
          <Image src="/company-mark.png" alt="" width={300} height={310} priority className={`fly-in ${styles.mark}`} />
        </div>
        <div id="apps" className={`flock ${styles.tiles}`}>
          {PRODUCTS.map((product) => (
            <ProductTile key={product.slug} product={product} locale={locale} eager />
          ))}
        </div>
      </section>

      {PRODUCTS.map((product) => (
        <ProductArea key={product.slug} product={product} locale={locale} />
      ))}

      <section className={`wrap ${styles.section}`}>
        <h2>{copy.blogTitle}</h2>
        <p className={styles.lead}>{copy.blogText}</p>
        <PostList posts={listPosts(undefined, locale)} locale={locale} />
      </section>

      <section className={`wrap ${styles.section} ${styles.about}`}>
        <h2>{copy.aboutTitle}</h2>
        <p className={styles.lead}>{copy.aboutText}</p>
      </section>
    </SiteShell>
  );
}

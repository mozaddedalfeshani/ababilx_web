import Image from "next/image";
import Link from "next/link";

import ProductActions from "@/components/site/product-actions";
import ProductFacts from "@/components/site/product-facts";
import ProductVisual from "@/components/site/product-visual";
import type { Locale, Product } from "@/content/products";
import { SITE_COPY } from "@/content/site-copy";
import { localePath } from "@/lib/page-metadata";
import styles from "./product-area.module.css";

/** A product's own full-width area on the home page, in its own colour. */
export default function ProductArea({ product, locale }: { product: Product; locale: Locale }) {
  const { headline, summary, facts } = product.text[locale];
  // "#download" only exists on the product page, so the home page leads there first.
  const productPath = localePath(locale, `/${product.slug}`);
  const actions = product.actions.map((action) =>
    action.href.startsWith("#") ? { ...action, href: `${productPath}${action.href}` } : action,
  );

  return (
    <section data-product={product.slug} className={styles.area}>
      <div className={`wrap ${styles.grid}`}>
        <div className={`rise ${styles.words}`}>
          <p className={styles.name}>
            <Image src={product.icon} alt="" width={40} height={40} unoptimized />
            <span translate="no">{product.name}</span>
          </p>
          <h2>{headline}</h2>
          <p>{summary}</p>
          <ProductFacts facts={facts} />
          <div className={styles.actions}>
            <ProductActions product={{ ...product, actions: actions.slice(0, 1) }} locale={locale} />
            <Link href={productPath} className="text-link">
              {SITE_COPY[locale].readMore(product.name)}
            </Link>
          </div>
        </div>
        <div className="rise"><ProductVisual slug={product.slug} locale={locale} /></div>
      </div>
    </section>
  );
}

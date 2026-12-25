import Image from "next/image";
import Link from "next/link";

import ProductActions from "@/components/site/product-actions";
import ProductFacts from "@/components/site/product-facts";
import ProductVisual from "@/components/site/product-visual";
import type { Locale, Product } from "@/content/products";
import { SITE_COPY } from "@/content/site-copy";
import { localePath } from "@/lib/page-metadata";
import styles from "./product-area.module.css";

/** Product preview for the selected platform. */
export default function ProductArea({ product, locale }: { product: Product; locale: Locale }) {
  const { headline, summary, facts } = product.text[locale];
  // "#download" only exists on the product page, so the home page leads there first.
  const productPath = localePath(locale, `/${product.slug}`);
  const isTalk = product.slug === "talk";
  const actions = (isTalk ? product.actions : product.actions.slice(0, 1)).map((action) =>
    action.href.startsWith("#") ? { ...action, href: `${productPath}${action.href}` } : action,
  );

  return (
    <article data-product={product.slug} className={styles.area}>
      <div className={styles.grid}>
        <div className={styles.words}>
          <p className={styles.name}>
            <Image src={product.icon} alt="" width={40} height={40} unoptimized />
            <span translate="no">{product.name}</span>
          </p>
          <h3>{headline}</h3>
          <p>{summary}</p>
          <ProductFacts facts={facts} />
          <div className={styles.actions}>
            <ProductActions product={{ ...product, actions }} locale={locale} />
            {isTalk && (
              <Link href={`${productPath}#install`} className="text-link">{SITE_COPY[locale].install}</Link>
            )}
            <Link href={productPath} className="text-link">
              {SITE_COPY[locale].readMore(product.name)}
            </Link>
          </div>
        </div>
        <div className={styles.visual}><ProductVisual slug={product.slug} locale={locale} /></div>
      </div>
    </article>
  );
}

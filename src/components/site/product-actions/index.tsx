import type { Locale, Product } from "@/content/products";
import styles from "./product-actions.module.css";

/** The download or open buttons, or a plain note when there is nothing to download yet. */
export default function ProductActions({ product, locale }: { product: Product; locale: Locale }) {
  if (product.actions.length === 0) {
    return <span className={styles.soon}>{product.comingSoon?.[locale]}</span>;
  }

  return product.actions.map(({ href, label }, index) => (
    <a key={href} href={href} rel="noopener" className={`button ${index > 0 ? "button-quiet" : ""}`}>
      {label[locale]}
    </a>
  ));
}

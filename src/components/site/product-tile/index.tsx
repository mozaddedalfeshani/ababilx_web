import Image from "next/image";
import Link from "next/link";

import type { Locale, Product } from "@/content/products";
import { localePath } from "@/lib/page-metadata";
import styles from "./product-tile.module.css";

interface ProductTileProps {
  product: Product;
  locale: Locale;
  /** True for tiles on the first screen, so their pictures load at once. */
  eager?: boolean;
}

/** One product as a coloured tile with its bird. The whole tile is the link. */
export default function ProductTile({ product, locale, eager = false }: ProductTileProps) {
  const { kind, short } = product.text[locale];

  return (
    <Link
      href={localePath(locale, `/${product.slug}`)}
      data-product={product.slug}
      className={styles.tile}
    >
      <span className={styles.name} translate="no">{product.name}</span>
      <span className={styles.kind}>{kind}</span>
      <span className={styles.short}>{short}</span>
      <Image
        src={product.bird}
        alt=""
        width={360}
        height={335}
        sizes="(max-width: 700px) 40vw, 220px"
        loading={eager ? "eager" : "lazy"}
        className={`fly-in ${styles.bird}`}
      />
    </Link>
  );
}

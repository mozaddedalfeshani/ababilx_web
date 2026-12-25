import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { Locale, Product } from "@/content/products";
import { localePath } from "@/lib/page-metadata";
import styles from "./product-tile.module.css";

interface ProductTileProps {
  product: Product;
  locale: Locale;
}

export default function ProductTile({ product, locale }: ProductTileProps) {
  return (
    <Link
      href={localePath(locale, `/${product.slug}`)}
      data-product={product.slug}
      className={styles.tile}
    >
      <span className={styles.name} translate="no">{product.name}</span>
      <span className={styles.kind}>{product.text[locale].kind}</span>
      <span className={styles.arrow}><ArrowUpRight size={22} strokeWidth={1.8} aria-hidden /></span>
      <Image
        src={product.bird}
        alt=""
        width={360}
        height={335}
        sizes="(max-width: 600px) 50vw, 215px"
        className={styles.bird}
      />
    </Link>
  );
}

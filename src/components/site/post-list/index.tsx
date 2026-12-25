import Link from "next/link";

import { findProduct, type Locale } from "@/content/products";
import type { BlogPost } from "@/lib/blog";
import { formatDate } from "@/lib/blog/format-date";
import { localePath } from "@/lib/page-metadata";
import styles from "./post-list.module.css";

interface PostListProps {
  posts: BlogPost[];
  locale: Locale;
  headingLevel?: "h2" | "h3";
}

export default function PostList({ posts, locale, headingLevel: Heading = "h3" }: PostListProps) {
  return (
    <ul className={styles.list}>
      {posts.map(({ product, slug, title, description, updated }) => (
        <li key={`${product}/${slug}`} data-product={product} className="rise">
          <span className={styles.meta}>
            <b>{findProduct(product)?.name}</b>
            <time dateTime={updated}>{formatDate(updated, locale)}</time>
          </span>
          <Heading>
            <Link href={localePath(locale, `/${product}/blog/${slug}`)}>{title}</Link>
          </Heading>
          <p>{description}</p>
        </li>
      ))}
    </ul>
  );
}

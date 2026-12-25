import Image from "next/image";
import Link from "next/link";

import PostList from "@/components/site/post-list";
import SiteShell from "@/components/site";
import type { Locale, Product } from "@/content/products";
import { SITE_COPY } from "@/content/site-copy";
import { listPosts } from "@/lib/blog";
import { localePath } from "@/lib/page-metadata";
import styles from "./blog.module.css";

interface BlogListPageProps {
  locale: Locale;
  /** Leave out for the blog of the whole company. */
  product?: Product;
}

export default function BlogListPage({ locale, product }: BlogListPageProps) {
  const copy = SITE_COPY[locale];

  return (
    <SiteShell locale={locale} path={product ? `/${product.slug}/blog` : "/blog"}>
      <div data-product={product?.slug}>
        <header className={`clouds ${styles.listHead}`}>
          <div className={`wrap ${styles.listHeadGrid}`}>
            <div>
              <h1>{product ? copy.guides(product.name) : copy.blogTitle}</h1>
              <p>{product ? product.text[locale].short : copy.blogText}</p>
              {product && (
                <Link href={localePath(locale, `/${product.slug}`)} className="text-link">
                  {copy.moreAbout(product.name)}
                </Link>
              )}
            </div>
            <Image
              src={product?.bird ?? "/company-mark.png"}
              alt=""
              width={260}
              height={245}
              priority
              className="fly-in"
            />
          </div>
        </header>
        <div className={`wrap ${styles.more}`}>
          <PostList posts={listPosts(product?.slug, locale)} locale={locale} headingLevel="h2" />
        </div>
      </div>
    </SiteShell>
  );
}

import Image from "next/image";
import Link from "next/link";

import PostList from "@/components/site/post-list";
import ProductActions from "@/components/site/product-actions";
import SiteShell from "@/components/site";
import type { Locale, Product } from "@/content/products";
import { SITE_COPY } from "@/content/site-copy";
import { listPosts, type BlogPost } from "@/lib/blog";
import { formatDate } from "@/lib/blog/format-date";
import { toJsonLd } from "@/lib/json-ld";
import { localePath } from "@/lib/page-metadata";
import { blogPostSchema } from "@/lib/page-schema";
import PostBody from "./post-body";
import styles from "./blog.module.css";

interface PostPageProps {
  product: Product;
  post: BlogPost;
  locale: Locale;
}

export default function PostPage({ product, post, locale }: PostPageProps) {
  const copy = SITE_COPY[locale];
  const productPath = localePath(locale, `/${product.slug}`);
  const morePosts = listPosts(product.slug, locale).filter(({ slug }) => slug !== post.slug);
  const actions = product.actions.filter(({ href }) => !href.startsWith("#")).slice(0, 1);

  return (
    <SiteShell locale={locale} path={`/${product.slug}/blog/${post.slug}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(blogPostSchema(product, post, locale)) }}
      />
      <article data-product={product.slug}>
        <header className={`clouds ${styles.postHead}`}>
          <div className={styles.column}>
            <nav className={styles.trail}>
              <Link href={productPath} className="text-link">{product.name}</Link>
              <Link href={`${productPath}/blog`} className="text-link">{copy.blog}</Link>
            </nav>
            <h1>{post.title}</h1>
            <p>{copy.updated} <time dateTime={post.updated}>{formatDate(post.updated, locale)}</time></p>
          </div>
        </header>

        <div className={styles.column}><PostBody source={post.body} /></div>

        <aside className={`${styles.column} ${styles.about}`}>
          <Image src={product.bird} alt="" width={200} height={186} />
          <div>
            <h2>{product.name}</h2>
            <p>{product.text[locale].short}</p>
            <div className={styles.aboutActions}>
              <Link href={productPath} className="button">{copy.moreAbout(product.name)}</Link>
              {actions.length > 0 && (
                <ProductActions product={{ ...product, actions }} locale={locale} />
              )}
            </div>
          </div>
        </aside>

        {morePosts.length > 0 && (
          <section className={`wrap ${styles.more}`}>
            <h2>{copy.guides(product.name)}</h2>
            <PostList posts={morePosts} locale={locale} />
          </section>
        )}
      </article>
    </SiteShell>
  );
}

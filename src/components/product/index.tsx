import Image from "next/image";

import PostList from "@/components/site/post-list";
import ProductActions from "@/components/site/product-actions";
import ProductFacts from "@/components/site/product-facts";
import ProductTile from "@/components/site/product-tile";
import ProductVisual from "@/components/site/product-visual";
import SiteShell from "@/components/site";
import { PRODUCTS, type Locale, type Product } from "@/content/products";
import { SITE_COPY } from "@/content/site-copy";
import { listPosts } from "@/lib/blog";
import { fetchFolioNoteRelease } from "@/lib/folio-note-release";
import { toJsonLd } from "@/lib/json-ld";
import { productPageSchema } from "@/lib/page-schema";
import { TALK_DESKTOP_MAC_INSTALL_CMD, TALK_DESKTOP_WIN_INSTALL_CMD } from "@/lib/talk-desktop-install";
import FolioDownload from "./folio-download";
import InstallCommand from "./install-command";
import styles from "./product.module.css";

export default async function ProductPage({ product, locale }: { product: Product; locale: Locale }) {
  const copy = SITE_COPY[locale];
  const text = product.text[locale];
  const posts = listPosts(product.slug, locale);
  const otherProducts = PRODUCTS.filter(({ slug }) => slug !== product.slug);
  const release = product.slug === "folio-note" ? await fetchFolioNoteRelease() : null;

  return (
    <SiteShell locale={locale} path={`/${product.slug}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(productPageSchema(product, locale, release?.version)) }}
      />

      <article data-product={product.slug}>
        <header className={`clouds ${styles.hero}`}>
          <div className={`wrap ${styles.heroGrid}`}>
            <div className={styles.words}>
              <p className={styles.name}>
                <Image src={product.icon} alt="" width={48} height={48} unoptimized />
                <span><b translate="no">{product.name}</b> {text.kind}</span>
              </p>
              <h1>{text.headline}</h1>
              <p className={styles.summary}>{text.summary}</p>
              <div className={styles.actions}>
                <ProductActions product={product} locale={locale} />
              </div>
              <ProductFacts facts={text.facts} />
            </div>
            <Image
              src={product.bird}
              alt=""
              width={720}
              height={669}
              sizes="(max-width: 900px) 70vw, 520px"
              priority
              className={`fly-in ${styles.bird}`}
            />
          </div>
        </header>

        <section className={`wrap ${styles.section} ${styles.split} ${styles.overview}`}>
          <div className={`rise ${styles.visual}`}><ProductVisual slug={product.slug} locale={locale} /></div>
          <div>
            <h2>{copy.features}</h2>
            <dl className={styles.features}>
              {text.features.map(({ title, text: detail }) => (
                <div key={title} className="rise"><dt>{title}</dt><dd>{detail}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        {release && <FolioDownload release={release} locale={locale} />}

        {product.slug === "talk" && (
          <section id="install" className={`wrap ${styles.section}`}>
            <h2>{copy.install}</h2>
            <p className={styles.lead}>{copy.installText}</p>
            <InstallCommand
              macCommand={TALK_DESKTOP_MAC_INSTALL_CMD}
              windowsCommand={TALK_DESKTOP_WIN_INSTALL_CMD}
              copyLabel={copy.copy}
              copiedLabel={copy.copied}
            />
          </section>
        )}

        <section className={styles.known}>
          <div className={`wrap ${styles.split}`}>
            <h2>{copy.goodToKnow}</h2>
            <ul>{text.goodToKnow.map((limit) => <li key={limit}>{limit}</li>)}</ul>
          </div>
        </section>

        <section className={`wrap ${styles.section} ${styles.split}`}>
          <h2>{copy.questions}</h2>
          <div className={styles.faqs}>
            {text.faqs.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        {posts.length > 0 && (
          <section className={`wrap ${styles.section} ${styles.guides}`}>
            <h2>{copy.guides(product.name)}</h2>
            <PostList posts={posts} locale={locale} />
          </section>
        )}
      </article>

      <section className={`wrap ${styles.section} ${styles.others}`}>
        <h2>{copy.otherApps}</h2>
        <div className={styles.tiles}>
          {otherProducts.map((other) => (
            <ProductTile key={other.slug} product={other} locale={locale} />
          ))}
        </div>
      </section>
    </SiteShell>
  );
}

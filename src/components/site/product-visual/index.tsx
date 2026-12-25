import Image from "next/image";

import type { Locale, ProductSlug } from "@/content/products";
import BoardPicture from "./board-picture";
import ChatPicture from "./chat-picture";
import DocumentPicture from "./document-picture";
import { PICTURE_COPY } from "./picture-copy";
import styles from "./product-visual.module.css";

interface ProductVisualProps {
  slug: ProductSlug;
  locale: Locale;
}

/** What the product looks like: real screenshots where we have them, a drawing where we do not. */
export default function ProductVisual({ slug, locale }: ProductVisualProps) {
  const { alt } = PICTURE_COPY[locale];

  switch (slug) {
    case "talk":
      return <ChatPicture locale={locale} label={alt.talk} />;
    case "workspace":
      return <BoardPicture locale={locale} label={alt.workspace} />;
    case "paper":
      return <DocumentPicture locale={locale} label={alt.paper} />;
    case "folio-note":
      return (
        <Image
          src="/products/folio-note-page.webp"
          alt={alt.folio}
          width={1600}
          height={1025}
          sizes="(max-width: 900px) 92vw, 640px"
          className={styles.window}
        />
      );
    case "wallet":
      return (
        <div className={styles.phones}>
          <PhoneShot src="/products/wallet-screen-1.webp" alt={alt.walletHome} height={1172} width={560} />
          <PhoneShot src="/products/wallet-screen-4.webp" alt={alt.walletMonth} height={1172} width={560} />
        </div>
      );
    case "guard":
      return (
        <div className={styles.phones}>
          <PhoneShot src="/products/guard-running.webp" alt={alt.guard} height={797} width={360} />
        </div>
      );
  }
}

interface PhoneShotProps {
  src: string;
  alt: string;
  width: number;
  height: number;
}

function PhoneShot({ src, alt, width, height }: PhoneShotProps) {
  return (
    <Image src={src} alt={alt} width={width} height={height} sizes="260px" className={styles.phone} />
  );
}

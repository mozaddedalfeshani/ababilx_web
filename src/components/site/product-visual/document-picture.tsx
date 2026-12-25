import type { Locale } from "@/content/products";
import { PICTURE_COPY } from "./picture-copy";
import styles from "./product-visual.module.css";

export default function DocumentPicture({ locale, label }: { locale: Locale; label: string }) {
  const { status, share, title, start, typing, end } = PICTURE_COPY[locale].document;

  return (
    <div role="img" aria-label={label} className={styles.sheet}>
      <div className={styles.shared}><span>{status}</span><span>{share}</span></div>
      <div className={styles.page}>
        <strong>{title}</strong>
        <p>{start}</p>
        <p><mark>{typing}</mark></p>
        <p>{end}</p>
      </div>
    </div>
  );
}

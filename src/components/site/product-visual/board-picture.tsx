import type { Locale } from "@/content/products";
import { PICTURE_COPY } from "./picture-copy";
import styles from "./product-visual.module.css";

export default function BoardPicture({ locale, label }: { locale: Locale; label: string }) {
  const { columns, wall } = PICTURE_COPY[locale].board;
  const lastColumn = columns.length - 1;

  return (
    <div role="img" aria-label={label} className={styles.sheet}>
      <div className={styles.board}>
        {columns.map(({ title, cards }, index) => (
          <div key={title}>
            <b>{title}</b>
            {cards.map(({ text, by }) => (
              <span key={text} className={`pop ${styles.card} ${index === lastColumn ? styles.done : ""}`}>
                {text}
                <small>{by}</small>
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className={styles.wall}>{wall}</div>
    </div>
  );
}

import type { Locale } from "@/content/products";
import { PICTURE_COPY } from "./picture-copy";
import styles from "./product-visual.module.css";

export default function ChatPicture({ locale, label }: { locale: Locale; label: string }) {
  const { name, status, lines, call, note } = PICTURE_COPY[locale].chat;

  return (
    <div role="img" aria-label={label} className={`${styles.sheet} ${styles.chat}`}>
      <div className={styles.chatTop}>
        <span className={styles.face}>{Array.from(name)[0]}</span>
        <span><b>{name}</b><small>{status}</small></span>
      </div>
      <div className={styles.messages}>
        {lines.map((line, index) => (
          <span key={line} className={`pop ${styles.message} ${index % 2 === 1 ? styles.mine : ""}`}>{line}</span>
        ))}
        <span className={`pop ${styles.call}`}>{call}</span>
      </div>
      <div className={styles.note}>{note}</div>
    </div>
  );
}
